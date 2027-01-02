// Where to reach the Starlink router, when its IPv4 address is not available.
//
// The router answers on 192.168.1.1 — which is also the factory default of most
// consumer routers, so a kit plugged in behind one of those has that address
// taken on the viewer's own wire and the router is unreachable by IPv4 no matter
// what (see lib/routerDiagnosis for the diagnosis of exactly that).
//
// It also answers the same gRPC on IPv6, and there the collision cannot happen:
// addresses are unique, so nothing else is wearing the router's. Measured on
// 2026-08-04 against a Mini — full wifi_get_clients on both its ULA and its
// global address, port 9001:
//
//   fe80::7624:9fff:fe2c:b65e%5   OPEN, but unusable — see the zone note below
//   fdc1:5296:c0f2:10::1          OPEN   (ULA)
//   2605:59c1:19af:3710::1        OPEN   (global)
//
// The address is derivable rather than configured: the router takes ::1 of each
// /64 it hands out, so a host that has an address in that prefix already knows
// where the router is. Nothing is scanned or asked of the router: which of its
// addresses is listening is settled by opening a connection and closing it again.
//
// Link-local is deliberately excluded even though it answers. A link-local URL
// needs a zone ("%5"), and WHATWG URL — which every fetch on every host is built
// on — rejects zone ids outright with "Failed to parse URL". It cannot be dialled
// from this codebase at all, so offering it would only produce failures.

import { ROUTER_LAN_ADDRESS } from "./dishClient";
import { expandIpv6, normalizeIpAddress, originFor } from "./ipAddress";
import { routerAddressForSubnet, SUBNET_PRESETS } from "./routerNetworks";

export { expandIpv6 };

export const ROUTER_PORT = 9001;

/** The address the router is reached at whenever nothing has taken it. Always
 *  dialled first, so on a working setup every request goes here, as it did before
 *  any of this existed. */
export const ROUTER_IPV4_ORIGIN = `http://${ROUTER_LAN_ADDRESS}:${ROUTER_PORT}`;

/** Whether an address is one the router's prefix can be derived from: a global
 *  or unique-local address on a real network. Link-local is excluded because it
 *  cannot be put in a URL (see the note at the top); loopback and multicast
 *  describe no LAN at all. */
function isDerivable(hextets: string[]): boolean {
  const first = Number.parseInt(hextets[0], 16);
  if (first === 0) return false; // ::1 and the unspecified address
  if ((first & 0xffc0) === 0xfe80) return false; // fe80::/10 link-local
  if ((first & 0xff00) === 0xff00) return false; // ff00::/8 multicast
  const isUniqueLocal = (first & 0xfe00) === 0xfc00; // fc00::/7
  const isGlobal = (first & 0xe000) === 0x2000; // 2000::/3
  return isUniqueLocal || isGlobal;
}

/**
 * The router's address in each /64 this host sits in — the prefix with ::1.
 *
 * Deduplicated and order-stable, so a host with several addresses in one prefix
 * (a stable address plus its temporary privacy addresses, which is the normal
 * case) yields that prefix once rather than three times.
 */
export function routerAddressesFrom(ownIps: readonly string[]): string[] {
  const seen = new Set<string>();
  for (const ip of ownIps) {
    const hextets = expandIpv6(ip);
    if (!hextets || !isDerivable(hextets)) continue;
    // Trailing zeros in the prefix stay written out: "fdc1:5296:c0f2:10::1" is
    // built by joining four hextets, so a prefix ending in 0 keeps its group
    // rather than collapsing into a second "::", which would be malformed.
    seen.add(`${hextets.slice(0, 4).join(":")}::1`);
  }
  return [...seen];
}

/** A dotted quad as one number, or null when it is not one. */
function ipv4ToNumber(address: string): number | null {
  if (address.includes(":") || normalizeIpAddress(address) !== address) return null;
  return address.split(".").reduce((value, octet) => value * 256 + Number(octet), 0);
}

/**
 * The address a Starlink router has when this host's own IPv4 address, written
 * with its prefix length ("10.3.8.207/16"), is in one of the subnets the official
 * app offers. Null for any other address.
 *
 * The prefix length has to match as well. These ranges are common, and a 10.0.0.x
 * network cut to /24 was not set up by a Starlink router.
 */
export function presetRouterAddress(ownCidr: string): string | null {
  const [address, prefixLength] = ownCidr.split("/");
  const own = ipv4ToNumber(address);
  if (own === null) return null;
  for (const subnet of SUBNET_PRESETS) {
    if (subnet.split("/")[1] !== prefixLength) continue;
    const router = routerAddressForSubnet(subnet);
    const hostsInSubnet = 2 ** (32 - Number(prefixLength));
    if (Math.floor(own / hostsInSubnet) === Math.floor(ipv4ToNumber(router)! / hostsInSubnet))
      return router;
  }
  return null;
}

/**
 * Every origin worth trying, IPv4 first.
 *
 * A host inside another of Starlink's subnets starts with the router's address
 * there, because on such a network nothing answers at the default one. A host
 * that is also inside the default subnet starts with the default all the same:
 * its other match is more likely a VPN's range that happens to look like one of
 * Starlink's, and the first address dialled should not be somebody else's.
 *
 * The order is the guarantee against regression: on a setup where the router's
 * IPv4 address is its own, the first entry accepts and every request goes there.
 *
 * A configured address replaces the list rather than joining it. Someone who set
 * one has told us the default is wrong for their network, and on the setups that
 * need this the default is not merely silent — it is another vendor's router,
 * sitting on the address ours would otherwise have. Trying it anyway would aim
 * this app's traffic at a stranger's box.
 */
export function routerOriginsFrom(
  ownIps: readonly string[],
  configuredAddress?: string | null,
): string[] {
  const configured = configuredAddress ? normalizeIpAddress(configuredAddress) : null;
  if (configured) return [originFor(configured, ROUTER_PORT)];
  const presets = ownIps.map(presetRouterAddress).filter((address) => address !== null);
  return [
    ...new Set([
      ...(presets.includes(ROUTER_LAN_ADDRESS) ? [ROUTER_IPV4_ORIGIN] : []),
      ...presets.map((address) => originFor(address, ROUTER_PORT)),
      ROUTER_IPV4_ORIGIN,
      ...routerAddressesFrom(ownIps).map((address) => `http://[${address}]:${ROUTER_PORT}`),
    ]),
  ];
}

/**
 * Opens a connection to an origin and closes it at once, sending nothing: proof
 * that something is listening there. Rejects when the connection is refused, or
 * when `signal` aborts before it is made.
 */
export type RouterDial = (origin: string, signal: AbortSignal) => Promise<void>;

/** The gap browsers leave between addresses (RFC 8305). The router is on this
 *  computer's own network and accepts in a few milliseconds. */
const DIAL_STAGGER_MS = 250;

/** A slow router is still the router, so timeouts alone forget it only after this
 *  long without an answer. Time, not a count: several pollers share it. */
const FORGET_AFTER_SILENT_MS = 15_000;

/**
 * What a failed call says about the address it went to.
 *
 * "unreachable": nothing is listening there.
 * "timeout": the deadline ran out, which a busy router does as well as an absent one.
 * "answered": the router replied with a gRPC error, so this is the router.
 * "other": anything else, such as an HTTP error or a dropped connection. From an
 * address that has answered before, that is the router struggling; from one that
 * never has, it is another box.
 */
export function routerFailureKind(
  error: unknown,
): "unreachable" | "timeout" | "answered" | "other" {
  const name = (error as { name?: unknown } | null)?.name;
  if (name === "TimeoutError" || name === "AbortError") return "timeout";
  const held = error as { grpcStatus?: unknown; httpStatus?: unknown } | null;
  if (typeof held?.grpcStatus === "number" && held.httpStatus === undefined) return "answered";
  // Node's fetch wraps the socket's error; Electron's net.fetch names Chromium's.
  const code = (error as { cause?: { code?: unknown } } | null)?.cause?.code;
  if (error instanceof TypeError && typeof code === "string" && UNREACHABLE_CODES.has(code))
    return "unreachable";
  if (error instanceof Error && UNREACHABLE_CODES.has(error.message)) return "unreachable";
  return "other";
}

const UNREACHABLE_CODES = new Set([
  "ECONNREFUSED",
  "EHOSTUNREACH",
  "ENETUNREACH",
  "EHOSTDOWN",
  "ENETDOWN",
  "EADDRNOTAVAIL",
  "net::ERR_CONNECTION_REFUSED",
  "net::ERR_CONNECTION_FAILED",
  "net::ERR_ADDRESS_UNREACHABLE",
  "net::ERR_ADDRESS_INVALID",
  "net::ERR_INTERNET_DISCONNECTED",
  "net::ERR_NETWORK_CHANGED",
]);

/**
 * Runs router calls against whichever of the router's addresses is listening,
 * and remembers it.
 *
 * Settled by connecting, not by requesting: the first address to accept a
 * connection gets the request and all the time left. A silent address cannot eat
 * the time a later one needs, and a busy router, which accepts at once and answers
 * late, is never cut short or asked twice. It is an embedded box that has rebooted
 * under load, so it gets at most one request per call.
 *
 * Concurrent calls share one search. With a single address there is nothing to
 * choose, and nothing is dialled. `readConfiguredAddress` is read per call so a
 * changed setting applies to the next request; the historian runs for weeks.
 *
 * `dishListsRouter` says whether the dish currently vouches for a Starlink router.
 * Without that, the gateway of a network that merely looks like one of Starlink's
 * is somebody else's, and is neither dialled nor asked.
 */
export function createRouterOrigins(
  listHostIps: () => readonly string[],
  readConfiguredAddress: () => string | null,
  dial: RouterDial,
  dishListsRouter: () => boolean = () => false,
) {
  let preferred: string | null = null;
  // When the remembered address last went from answering to timing out.
  let silentSince: number | null = null;
  let search: { candidates: string; result: Promise<string> } | null = null;
  // Addresses the router has answered from. Only these are given the benefit of
  // the doubt, so a struggling router is never asked twice in one call.
  const answeredFrom = new Set<string>();
  let lastConfigured: string | null | undefined;

  // An address that has already answered stays in use while the dish is silent.
  const listOwnIps = () =>
    listHostIps().filter((ip) => {
      const preset = presetRouterAddress(ip);
      if (!preset || dishListsRouter()) return true;
      const origin = originFor(preset, ROUTER_PORT);
      return origin === preferred && answeredFrom.has(origin);
    });

  /** Note what a failed call says about `origin`, and whether to look elsewhere now. */
  function failed(origin: string, error: unknown): boolean {
    let kind = routerFailureKind(error);
    if (kind === "answered") answeredFrom.add(origin);
    if (kind === "other" && !answeredFrom.has(origin)) kind = "unreachable";
    if (kind === "answered" || kind === "other") {
      silentSince = null;
      return false;
    }
    if (kind === "timeout") {
      silentSince ??= Date.now();
      if (Date.now() - silentSince < FORGET_AFTER_SILENT_MS) return false;
    }
    if (preferred === origin) preferred = null;
    silentSince = null;
    return kind === "unreachable";
  }

  /** The first candidate to accept a connection, shared by every call waiting on it. */
  function listening(candidates: string[], deadline: number): Promise<string> {
    const key = candidates.join(" ");
    if (search?.candidates !== key) {
      const result = race(candidates, dial, deadline).finally(() => {
        if (search?.result === result) search = null;
      });
      search = { candidates: key, result };
    }
    return byDeadline(search.result, deadline);
  }

  return {
    /** For diagnostics and tests — which origin is currently believed good. */
    get current(): string | null {
      return preferred;
    },
    /**
     * Run `run` against the router's listening address, given what is left of
     * `budgetMs`. Its failure is rethrown as it is, so callers see the real error.
     *
     * Another address is asked only after one the router has never answered from
     * fails, such as another vendor's box on 192.168.1.1 that accepts and then
     * answers in plain HTTP or hangs up.
     */
    async run<T>(
      run: (origin: string, timeoutMs: number) => Promise<T>,
      budgetMs = Infinity,
    ): Promise<T> {
      const deadline = Date.now() + budgetMs;
      const remaining = () => Math.max(0, deadline - Date.now());
      const configured = readConfiguredAddress();
      if (lastConfigured !== undefined && configured !== lastConfigured) {
        answeredFrom.clear();
        preferred = null;
        silentSince = null;
        search = null;
      }
      lastConfigured = configured;
      const candidates = routerOriginsFrom(listOwnIps(), configured);
      if (candidates.length === 1) return run(candidates[0], budgetMs);

      const notTheRouter = new Set<string>();
      const attempt = async (origin: string): Promise<{ result: T } | { error: unknown }> => {
        try {
          const result = await run(origin, remaining());
          answeredFrom.add(origin);
          silentSince = null;
          return { result };
        } catch (error) {
          if (!failed(origin, error) || remaining() === 0) throw error;
          notTheRouter.add(origin);
          return { error };
        }
      };

      let lastError: unknown = null;
      if (preferred !== null && candidates.includes(preferred)) {
        const outcome = await attempt(preferred);
        if ("result" in outcome) return outcome.result;
        lastError = outcome.error;
      }
      for (;;) {
        const left = candidates.filter((origin) => !notTheRouter.has(origin));
        if (left.length === 0) throw lastError;
        const origin = await listening(left, deadline);
        preferred = origin;
        const outcome = await attempt(origin);
        if ("result" in outcome) return outcome.result;
        lastError = outcome.error;
      }
    },
  };
}

/**
 * Dial the candidates in order, each `DIAL_STAGGER_MS` after the last or as soon as
 * the one before it is refused, and resolve with the first to accept. The rest are
 * abandoned. Rejects with the last refusal, or a timeout, when none accepts in time.
 */
function race(candidates: string[], dial: RouterDial, deadline: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const abandon = new AbortController();
    const expiry = Number.isFinite(deadline)
      ? AbortSignal.timeout(Math.max(0, deadline - Date.now()))
      : null;
    const signal = expiry ? AbortSignal.any([abandon.signal, expiry]) : abandon.signal;
    let next = 0;
    let pending = 0;
    let settled = false;
    let lastError: unknown = null;
    let staggerTimer: ReturnType<typeof setTimeout> | undefined;

    const settle = (outcome: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(staggerTimer);
      signal.removeEventListener("abort", onExpired);
      abandon.abort();
      outcome();
    };
    const onExpired = () => settle(() => reject(lastError ?? expiry?.reason));
    signal.addEventListener("abort", onExpired);

    const start = () => {
      clearTimeout(staggerTimer);
      if (settled || next >= candidates.length) return;
      const origin = candidates[next++];
      pending++;
      dial(origin, signal).then(
        () => settle(() => resolve(origin)),
        (error: unknown) => {
          pending--;
          if (settled) return;
          lastError = error;
          if (next < candidates.length) start();
          else if (pending === 0) settle(() => reject(error));
        },
      );
      if (next < candidates.length) staggerTimer = setTimeout(start, DIAL_STAGGER_MS);
    };
    start();
  });
}

/** `promise`, or a TimeoutError once `deadline` passes, whichever comes first. */
function byDeadline<T>(promise: Promise<T>, deadline: number): Promise<T> {
  if (!Number.isFinite(deadline)) return promise;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new DOMException("router search timed out", "TimeoutError")),
      Math.max(0, deadline - Date.now()),
    );
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}
