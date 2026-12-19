import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import { GrpcWebError } from "./grpcWeb";
import {
  createRouterOrigins,
  expandIpv6,
  presetRouterAddress,
  ROUTER_IPV4_ORIGIN,
  routerAddressesFrom,
  routerFailureKind,
  routerOriginsFrom,
  type RouterDial,
} from "./routerEndpoint";

// The addresses this machine actually held on 2026-08-04, on a Mini whose
// router answered gRPC at fdc1:5296:c0f2:10::1 and 2605:59c1:19af:3710::1.
const GLOBAL = "2605:59c1:19af:3710:eebe:dbb2:f62:5bb0";
const GLOBAL_TEMPORARY = "2605:59c1:19af:3710:6529:4b59:2a76:ee4f";
const ULA = "fdc1:5296:c0f2:10:b0d:16d5:8cb2:95ff";
const LINK_LOCAL = "fe80::8cda:2771:60ea:2c2c%5";

describe("expandIpv6", () => {
  it("expands a compressed address to eight hextets", () => {
    expect(expandIpv6("fe80::1")).toEqual(["fe80", "0", "0", "0", "0", "0", "0", "1"]);
    expect(expandIpv6("::1")).toEqual(["0", "0", "0", "0", "0", "0", "0", "1"]);
    expect(expandIpv6("2605:59c1:19af:3710::")).toEqual([
      "2605",
      "59c1",
      "19af",
      "3710",
      "0",
      "0",
      "0",
      "0",
    ]);
  });

  it("keeps an already-full address intact", () => {
    expect(expandIpv6(GLOBAL)).toEqual([
      "2605",
      "59c1",
      "19af",
      "3710",
      "eebe",
      "dbb2",
      "f62",
      "5bb0",
    ]);
  });

  it("drops a zone id before parsing", () => {
    expect(expandIpv6(LINK_LOCAL)?.slice(0, 2)).toEqual(["fe80", "0"]);
  });

  it("rejects what it cannot reason about", () => {
    expect(expandIpv6("192.168.1.1")).toBeNull();
    expect(expandIpv6("::ffff:192.168.1.1")).toBeNull(); // IPv4-embedded
    expect(expandIpv6("2605::19af::3710")).toBeNull(); // two "::"
    expect(expandIpv6("2605:59c1:19af:3710")).toBeNull(); // too few, uncompressed
    expect(expandIpv6("2605:59c1:19af:3710:eebe:dbb2:f62:5bb0:extra")).toBeNull();
    expect(expandIpv6("zzzz::1")).toBeNull();
    expect(expandIpv6("")).toBeNull();
  });
});

describe("routerAddressesFrom", () => {
  it("derives the router's address from a global prefix", () => {
    expect(routerAddressesFrom([GLOBAL])).toEqual(["2605:59c1:19af:3710::1"]);
  });

  it("derives it from a unique-local prefix, keeping a zero-valued hextet", () => {
    // The fourth group is "10"; collapsing it would produce a second "::".
    expect(routerAddressesFrom([ULA])).toEqual(["fdc1:5296:c0f2:10::1"]);
  });

  it("yields one entry per prefix, not per address", () => {
    // A host normally holds a stable address plus temporary privacy addresses
    // in the same /64. They all point at one router.
    expect(routerAddressesFrom([GLOBAL, GLOBAL_TEMPORARY, ULA])).toEqual([
      "2605:59c1:19af:3710::1",
      "fdc1:5296:c0f2:10::1",
    ]);
  });

  it("ignores addresses that describe no reachable LAN", () => {
    // Link-local answers on the wire but cannot be put in a URL; loopback,
    // multicast and IPv4 describe nothing to derive from.
    expect(routerAddressesFrom([LINK_LOCAL, "::1", "ff02::1", "192.168.1.53"])).toEqual([]);
  });

  it("is empty when the host knows none of its own addresses", () => {
    // The browser extension's case: no way to read its own IPv6.
    expect(routerAddressesFrom([])).toEqual([]);
  });
});

describe("routerOriginsFrom", () => {
  it("always offers IPv4 first", () => {
    const origins = routerOriginsFrom([GLOBAL]);
    expect(origins[0]).toBe(ROUTER_IPV4_ORIGIN);
    expect(origins[1]).toBe("http://[2605:59c1:19af:3710::1]:9001");
  });

  it("offers IPv4 alone when nothing can be derived", () => {
    expect(routerOriginsFrom([])).toEqual([ROUTER_IPV4_ORIGIN]);
  });

  it("replaces the whole list with a configured address", () => {
    expect(routerOriginsFrom([GLOBAL], "192.168.2.1")).toEqual(["http://192.168.2.1:9001"]);
  });

  it("brackets a configured IPv6 address", () => {
    expect(routerOriginsFrom([], "fdc1:5296:c0f2:10::1")).toEqual([
      "http://[fdc1:5296:c0f2:10::1]:9001",
    ]);
  });

  it("falls back to the defaults when the configured address is unusable", () => {
    expect(routerOriginsFrom([], "192.168.2")).toEqual([ROUTER_IPV4_ORIGIN]);
    expect(routerOriginsFrom([], "")).toEqual([ROUTER_IPV4_ORIGIN]);
    expect(routerOriginsFrom([], null)).toEqual([ROUTER_IPV4_ORIGIN]);
  });
});

describe("presetRouterAddress", () => {
  it.each([
    ["10.3.8.207/16", "10.3.0.1"], // a Mini set to 10.3.0.1/16, 2026-12-12
    ["10.0.200.4/16", "10.0.0.1"],
    ["192.168.4.20/24", "192.168.4.1"],
    ["192.168.1.53/24", "192.168.1.1"],
  ])("finds the router for %s", (own, router) => {
    expect(presetRouterAddress(own)).toBe(router);
  });

  it.each([
    "10.0.0.5/24", // another vendor's 10.0.0.x
    "10.75.1.2/16",
    "10.4.0.9/16",
    "192.168.5.20/24",
    "10.3.8.207/32", // a VPN's address
    "10.3.8.207", // prefix length unknown
    "fd31:f2af:2ed9:10:1:2:3:4",
  ])("finds none for %s", (own) => {
    expect(presetRouterAddress(own)).toBeNull();
  });
});

describe("routerFailureKind", () => {
  const refused = () => Object.assign(new Error("connect ECONNREFUSED"), { code: "ECONNREFUSED" });

  it("reads a refused connection from Node's fetch and from Electron's", () => {
    expect(routerFailureKind(new TypeError("fetch failed", { cause: refused() }))).toBe(
      "unreachable",
    );
    expect(routerFailureKind(new Error("net::ERR_CONNECTION_REFUSED"))).toBe("unreachable");
  });

  it("reads a deadline as a timeout, whoever set it", () => {
    expect(routerFailureKind(new DOMException("aborted", "TimeoutError"))).toBe("timeout");
    expect(routerFailureKind(new DOMException("aborted", "AbortError"))).toBe("timeout");
  });

  it("reads a gRPC error as the router answering", () => {
    expect(routerFailureKind(new GrpcWebError(7, "denied"))).toBe("answered");
  });

  it("leaves a plain HTTP error, a dropped connection or a bug undecided", () => {
    expect(routerFailureKind(new GrpcWebError(2, "HTTP 503", 503))).toBe("other");
    expect(routerFailureKind(new Error("net::ERR_EMPTY_RESPONSE"))).toBe("other");
    const reset = Object.assign(new Error("reset"), { code: "ECONNRESET" });
    expect(routerFailureKind(new TypeError("fetch failed", { cause: reset }))).toBe("other");
    expect(routerFailureKind(new TypeError("Cannot read properties of undefined"))).toBe("other");
    expect(routerFailureKind(undefined)).toBe("other");
  });
});

describe("createRouterOrigins", () => {
  const IPV6_GLOBAL = "http://[2605:59c1:19af:3710::1]:9001";
  const IPV6_ULA = "http://[fdc1:5296:c0f2:10::1]:9001";

  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  type Listening = "accepts" | "refuses" | "silent";

  /**
   * A stand-in network: how each origin answers a dial, with every dial logged.
   * A silent origin never accepts; its dial fails only when abandoned.
   */
  function network(listening: Record<string, Listening>, acceptAfterMs = 1) {
    const dialled: string[] = [];
    const dial: RouterDial = (origin, signal) =>
      new Promise((resolve, reject) => {
        dialled.push(origin);
        const fail = () => reject(signal.reason);
        signal.addEventListener("abort", fail, { once: true });
        const state = listening[origin] ?? "silent";
        if (state === "refuses")
          setTimeout(
            () => reject(Object.assign(new Error("refused"), { code: "ECONNREFUSED" })),
            1,
          );
        if (state === "accepts") setTimeout(resolve, acceptAfterMs);
      });
    return { dial, dialled };
  }

  /** A request that is answered after `replyMs`, or never; it fails at its deadline. */
  function request(replyMs: number | null, asked: [string, number][]) {
    return (origin: string, timeoutMs: number) => {
      asked.push([origin, timeoutMs]);
      return new Promise<string>((resolve, reject) => {
        const deadline = setTimeout(
          () => reject(new DOMException("aborted", "TimeoutError")),
          timeoutMs,
        );
        if (replyMs !== null)
          setTimeout(() => {
            clearTimeout(deadline);
            resolve(origin);
          }, replyMs);
      });
    };
  }

  /** Settle `promise` once fake time has run far enough for it to. */
  async function settle<T>(promise: Promise<T>, ms = 20_000): Promise<T | Error> {
    const outcome = promise.catch((error: Error) => error);
    await vi.advanceTimersByTimeAsync(ms);
    return outcome;
  }

  it("dials nothing when there is only one address to try", async () => {
    const { dial, dialled } = network({});
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => [],
      () => null,
      dial,
    );
    await settle(origins.run(request(1, asked), 4_000));
    expect(dialled).toEqual([]);
    expect(asked).toEqual([[ROUTER_IPV4_ORIGIN, 4_000]]);
  });

  it("dials only the configured address, and re-reads it per call", async () => {
    let configured: string | null = "192.168.2.1";
    const { dial, dialled } = network({ [ROUTER_IPV4_ORIGIN]: "accepts" });
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => [GLOBAL],
      () => configured,
      dial,
    );
    await settle(origins.run(request(1, asked), 4_000));
    configured = null;
    await settle(origins.run(request(1, asked), 4_000));
    expect(asked.map(([origin]) => origin)).toEqual([
      "http://192.168.2.1:9001",
      ROUTER_IPV4_ORIGIN,
    ]);
    expect(dialled).toEqual([ROUTER_IPV4_ORIGIN]);
  });

  it("finds a working IPv4 with one dial, then asks it directly with the whole budget", async () => {
    const { dial, dialled } = network({
      [ROUTER_IPV4_ORIGIN]: "accepts",
      [IPV6_GLOBAL]: "accepts",
    });
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => [GLOBAL],
      () => null,
      dial,
    );
    await settle(origins.run(request(10, asked), 4_000));
    await settle(origins.run(request(10, asked), 4_000));
    expect(dialled).toEqual([ROUTER_IPV4_ORIGIN]);
    expect(asked[0][0]).toBe(ROUTER_IPV4_ORIGIN);
    expect(asked[0][1]).toBeGreaterThan(3_990);
    expect(asked[1]).toEqual([ROUTER_IPV4_ORIGIN, 4_000]);
  });

  it("reaches the router on IPv6 when 192.168.1.1 is silent, within the budget", async () => {
    const { dial, dialled } = network({ [IPV6_GLOBAL]: "accepts" });
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => [GLOBAL, ULA],
      () => null,
      dial,
    );
    const startedAt = Date.now();
    let answeredAt = 0;
    const result = await settle(
      origins.run(request(10, asked), 4_000).then((origin) => {
        answeredAt = Date.now();
        return origin;
      }),
    );
    expect(result).toBe(IPV6_GLOBAL);
    expect(dialled).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL]);
    expect(asked).toHaveLength(1);
    expect(asked[0][1]).toBeGreaterThan(3_700);
    expect(origins.current).toBe(IPV6_GLOBAL);
    // One stagger, one accept, one reply: nowhere near the 4s an even split would have spent.
    expect(answeredAt - startedAt).toBeLessThan(300);
  });

  it("moves on at once from an address that refuses", async () => {
    const { dial, dialled } = network({
      [ROUTER_IPV4_ORIGIN]: "refuses",
      [IPV6_GLOBAL]: "accepts",
    });
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => [GLOBAL],
      () => null,
      dial,
    );
    await settle(origins.run(request(1, asked), 4_000));
    expect(dialled).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL]);
    // Refused after 1ms and accepted 1ms later: nowhere near the 250ms stagger.
    expect(asked[0][1]).toBeGreaterThan(3_990);
  });

  it("asks a busy router once, with the whole budget, however slow it is", async () => {
    // The case an even split got wrong: the router accepts at once and answers late.
    const { dial } = network({ [ROUTER_IPV4_ORIGIN]: "accepts", [IPV6_GLOBAL]: "accepts" });
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => [GLOBAL, ULA],
      () => null,
      dial,
    );
    const result = await settle(origins.run(request(2_500, asked), 4_000));
    expect(result).toBe(ROUTER_IPV4_ORIGIN);
    expect(asked).toHaveLength(1);
  });

  it("keeps a slow router through timeouts, asking nobody else, until 15s of silence", async () => {
    const { dial, dialled } = network({
      [ROUTER_IPV4_ORIGIN]: "accepts",
      [IPV6_GLOBAL]: "accepts",
    });
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => [GLOBAL],
      () => null,
      dial,
    );
    await settle(origins.run(request(1, asked), 4_000));
    expect(dialled).toHaveLength(1);

    // Four polls 4s apart that all time out: 12s of silence, still remembered.
    for (let poll = 0; poll < 4; poll++) {
      const outcome = await settle(origins.run(request(null, asked), 4_000), 4_000);
      expect((outcome as Error).name).toBe("TimeoutError");
    }
    expect(origins.current).toBe(ROUTER_IPV4_ORIGIN);
    expect(dialled).toHaveLength(1);
    expect(
      asked.slice(1).every(([origin, ms]) => origin === ROUTER_IPV4_ORIGIN && ms === 4_000),
    ).toBe(true);

    // The next timeout passes 15s: forgotten, and the call after it searches again.
    await settle(origins.run(request(null, asked), 4_000), 4_000);
    expect(origins.current).toBeNull();
    await settle(origins.run(request(1, asked), 4_000));
    expect(dialled).toHaveLength(2);
    expect(origins.current).toBe(ROUTER_IPV4_ORIGIN);
  });

  it("asks once when the router's very first reply is a gRPC error", async () => {
    const { dial, dialled } = network({
      [ROUTER_IPV4_ORIGIN]: "accepts",
      [IPV6_GLOBAL]: "accepts",
    });
    const origins = createRouterOrigins(
      () => [GLOBAL],
      () => null,
      dial,
    );
    const tried: string[] = [];
    const outcome = await settle(
      origins.run(async (origin) => {
        tried.push(origin);
        throw new GrpcWebError(7, "denied");
      }, 4_000),
    );
    expect((outcome as Error).message).toContain("status 7");
    expect(tried).toEqual([ROUTER_IPV4_ORIGIN]);
    expect(dialled).toEqual([ROUTER_IPV4_ORIGIN]);
    expect(origins.current).toBe(ROUTER_IPV4_ORIGIN);

    // A gRPC error proved it is the router, so a 503 from it next is not a reason to look elsewhere.
    await settle(
      origins.run(async (origin) => {
        tried.push(origin);
        throw new GrpcWebError(2, "HTTP 503", 503);
      }, 4_000),
    );
    expect(tried).toEqual([ROUTER_IPV4_ORIGIN, ROUTER_IPV4_ORIGIN]);
  });

  it.each([
    ["an HTTP 503", () => new GrpcWebError(2, "HTTP 503", 503)],
    [
      "a dropped connection",
      () =>
        new TypeError("fetch failed", {
          cause: Object.assign(new Error("reset"), { code: "ECONNRESET" }),
        }),
    ],
  ])("asks a router that has answered before only once when it fails with %s", async (_, error) => {
    const { dial, dialled } = network({
      [ROUTER_IPV4_ORIGIN]: "accepts",
      [IPV6_GLOBAL]: "accepts",
    });
    const origins = createRouterOrigins(
      () => [GLOBAL],
      () => null,
      dial,
    );
    await settle(origins.run(async () => "ok", 4_000));
    const tried: string[] = [];
    await settle(
      origins.run(async (origin) => {
        tried.push(origin);
        throw error();
      }, 4_000),
    );
    expect(tried).toEqual([ROUTER_IPV4_ORIGIN]);
    expect(dialled).toHaveLength(1);
    expect(origins.current).toBe(ROUTER_IPV4_ORIGIN);
  });

  it.each([
    ["answers in plain HTTP", () => new GrpcWebError(2, "HTTP 404", 404)],
    ["hangs up", () => new Error("net::ERR_EMPTY_RESPONSE")],
  ])(
    "moves on to IPv6 when another vendor's box on 192.168.1.1 accepts and %s",
    async (_, error) => {
      const { dial, dialled } = network({
        [ROUTER_IPV4_ORIGIN]: "accepts",
        [IPV6_GLOBAL]: "accepts",
      });
      const origins = createRouterOrigins(
        () => [GLOBAL],
        () => null,
        dial,
      );
      const tried: string[] = [];
      const ask = async (origin: string) => {
        tried.push(origin);
        if (origin === ROUTER_IPV4_ORIGIN) throw error();
        return "status";
      };
      expect(await settle(origins.run(ask, 4_000))).toBe("status");
      expect(await settle(origins.run(ask, 4_000))).toBe("status");
      // The wrong box is asked once, at start; after that the router is asked directly.
      expect(tried).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL, IPV6_GLOBAL]);
      expect(dialled).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL]);
    },
  );

  it("searches again in the same call when the remembered address refuses", async () => {
    // A kit carried to another network: the address that worked there means
    // nothing here, and must not be clung to.
    const listening: Record<string, Listening> = {
      [ROUTER_IPV4_ORIGIN]: "accepts",
      [IPV6_GLOBAL]: "accepts",
    };
    const { dial, dialled } = network(listening);
    const origins = createRouterOrigins(
      () => [GLOBAL],
      () => null,
      dial,
    );
    await settle(origins.run(async () => "ok", 4_000));
    listening[ROUTER_IPV4_ORIGIN] = "refuses";
    const tried: string[] = [];
    const result = await settle(
      origins.run(async (origin) => {
        tried.push(origin);
        if (origin === ROUTER_IPV4_ORIGIN)
          throw new TypeError("fetch failed", {
            cause: Object.assign(new Error("refused"), { code: "ECONNREFUSED" }),
          });
        return "clients";
      }, 4_000),
    );
    expect(result).toBe("clients");
    expect(tried).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL]);
    // The search after the refusal skips the address that just refused.
    expect(dialled).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL]);
    expect(origins.current).toBe(IPV6_GLOBAL);
  });

  it("searches again when this computer's addresses no longer include the remembered one", async () => {
    let ownIps = [GLOBAL];
    const { dial, dialled } = network({ [IPV6_GLOBAL]: "accepts", [IPV6_ULA]: "accepts" });
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => ownIps,
      () => null,
      dial,
    );
    await settle(origins.run(request(1, asked), 4_000));
    expect(origins.current).toBe(IPV6_GLOBAL);
    ownIps = [ULA];
    await settle(origins.run(request(1, asked), 4_000));
    expect(origins.current).toBe(IPV6_ULA);
    expect(dialled.at(-1)).toBe(IPV6_ULA);
  });

  it("lets calls that arrive together share one search", async () => {
    const { dial, dialled } = network({ [ROUTER_IPV4_ORIGIN]: "accepts" }, 50);
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => [GLOBAL],
      () => null,
      dial,
    );
    const calls = [1, 2, 3].map(() => origins.run(request(1, asked), 4_000));
    await settle(Promise.all(calls));
    expect(dialled).toEqual([ROUTER_IPV4_ORIGIN]);
    expect(asked).toHaveLength(3);
  });

  it("gives up on time, asking nothing, when no address accepts", async () => {
    const { dial, dialled } = network({});
    const asked: [string, number][] = [];
    const origins = createRouterOrigins(
      () => [GLOBAL, ULA],
      () => null,
      dial,
    );
    const startedAt = Date.now();
    let failedAt = 0;
    const call = origins.run(request(1, asked), 4_000).catch((error: Error) => {
      failedAt = Date.now();
      return error;
    });
    const outcome = await settle(call);
    expect((outcome as Error).name).toBe("TimeoutError");
    expect(failedAt - startedAt).toBe(4_000);
    expect(dialled).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL, IPV6_ULA]);
    expect(asked).toEqual([]);
    expect(origins.current).toBeNull();
  });

  it("rethrows the refusal when every address refuses", async () => {
    const { dial } = network({
      [ROUTER_IPV4_ORIGIN]: "refuses",
      [IPV6_GLOBAL]: "refuses",
    });
    const origins = createRouterOrigins(
      () => [GLOBAL],
      () => null,
      dial,
    );
    const outcome = await settle(origins.run(async () => "ok", 4_000));
    expect((outcome as Error & { code?: string }).code).toBe("ECONNREFUSED");
  });

  describe("inside one of Starlink's other subnets", () => {
    const MINI_ORIGIN = "http://10.3.0.1:9001";
    const onMini = () => ["10.3.8.207/16", GLOBAL];

    it("dials the router there first while the dish lists one", async () => {
      const { dial, dialled } = network({
        [MINI_ORIGIN]: "accepts",
        [ROUTER_IPV4_ORIGIN]: "accepts",
      });
      const origins = createRouterOrigins(
        onMini,
        () => null,
        dial,
        () => true,
      );
      expect(await settle(origins.run(request(1, []), 4_000))).toBe(MINI_ORIGIN);
      expect(dialled).toEqual([MINI_ORIGIN]);
    });

    it.each([
      ["before", ["192.168.1.53/24", "10.0.5.9/16"]],
      ["after", ["10.0.5.9/16", "192.168.1.53/24"]],
    ])(
      "starts at the default when the host is also inside it, listed %s a VPN's",
      async (_order, ips) => {
        const VPN_ORIGIN = "http://10.0.0.1:9001";
        const { dial, dialled } = network({
          [ROUTER_IPV4_ORIGIN]: "accepts",
          [VPN_ORIGIN]: "accepts",
        });
        const origins = createRouterOrigins(
          () => ips,
          () => null,
          dial,
          () => true,
        );
        expect(await settle(origins.run(request(1, []), 4_000))).toBe(ROUTER_IPV4_ORIGIN);
        expect(dialled).toEqual([ROUTER_IPV4_ORIGIN]);
      },
    );

    it("neither dials nor asks that address when the dish lists no router", async () => {
      const { dial, dialled } = network({ [MINI_ORIGIN]: "accepts" });
      const asked: [string, number][] = [];
      const origins = createRouterOrigins(
        onMini,
        () => null,
        dial,
        () => false,
      );
      await settle(origins.run(request(1, asked), 4_000));
      expect(dialled).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL]);
      expect(asked).toEqual([]);
    });

    it("keeps an address that has answered while the dish is silent, until it fails", async () => {
      let listed = true;
      const { dial, dialled } = network({
        [MINI_ORIGIN]: "accepts",
        [ROUTER_IPV4_ORIGIN]: "refuses",
        [IPV6_GLOBAL]: "refuses",
      });
      const origins = createRouterOrigins(
        onMini,
        () => null,
        dial,
        () => listed,
      );
      await settle(origins.run(request(1, []), 4_000));
      listed = false;
      expect(await settle(origins.run(request(1, []), 4_000))).toBe(MINI_ORIGIN);
      expect(dialled).toEqual([MINI_ORIGIN]);

      const refused = new Error("net::ERR_CONNECTION_REFUSED");
      await settle(origins.run(() => Promise.reject(refused), 4_000));
      dialled.length = 0;
      await settle(origins.run(request(1, []), 4_000));
      expect(dialled).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL]);
    });

    it("drops an address that only accepted a connection once the dish lists no router", async () => {
      let listed = true;
      const { dial, dialled } = network({ [MINI_ORIGIN]: "accepts" });
      const origins = createRouterOrigins(
        onMini,
        () => null,
        dial,
        () => listed,
      );
      await settle(origins.run(request(null, []), 4_000), 5_000);
      expect(origins.current).toBe(MINI_ORIGIN);
      listed = false;
      dialled.length = 0;
      const asked: [string, number][] = [];
      await settle(origins.run(request(1, asked), 4_000));
      expect(dialled).toEqual([ROUTER_IPV4_ORIGIN, IPV6_GLOBAL]);
      expect(asked).toEqual([]);
    });

    it("asks a configured address and nothing else", async () => {
      const { dial, dialled } = network({ [MINI_ORIGIN]: "accepts" });
      const asked: [string, number][] = [];
      const origins = createRouterOrigins(
        onMini,
        () => "192.168.2.1",
        dial,
        () => true,
      );
      await settle(origins.run(request(1, asked), 4_000));
      expect(dialled).toEqual([]);
      expect(asked).toEqual([["http://192.168.2.1:9001", 4_000]]);
    });

    it("asks the default address without dialling when that is the subnet", async () => {
      const { dial, dialled } = network({});
      const asked: [string, number][] = [];
      const origins = createRouterOrigins(
        () => ["192.168.1.53/24"],
        () => null,
        dial,
        () => true,
      );
      await settle(origins.run(request(1, asked), 4_000));
      expect(dialled).toEqual([]);
      expect(asked).toEqual([[ROUTER_IPV4_ORIGIN, 4_000]]);
    });
  });
});
