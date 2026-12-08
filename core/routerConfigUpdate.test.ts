import { describe, expect, it } from "vitest";
import {
  buildMeshConfigs,
  buildRouterConfigRequest,
  meshNameRefusal,
  normalizeNameservers,
  readRouterConfigContext,
  MAX_NAMESERVERS,
} from "./routerConfigUpdate";

const TARGET = "Router-010000000000000001B31340";

const ROUTER_NETWORKS = [
  {
    ipv4: "192.168.1.1/24",
    domain: "lan",
    vlan: 100,
    basicServiceSets: [
      {
        ssid: "StarL X",
        band: "RF_2GHZ",
        bssid: "aa:bb:cc:dd:ee:ff",
        ifaceName: "ra0",
        authWpa2Wpa3: { password: "•••••" },
      },
    ],
  },
];

describe("normalizeNameservers", () => {
  it("keeps order, so the first stays the primary", () => {
    expect(normalizeNameservers(["1.1.1.1", "1.0.0.1"])).toEqual(["1.1.1.1", "1.0.0.1"]);
  });

  it("accepts IPv6 resolvers alongside IPv4", () => {
    expect(normalizeNameservers(["1.1.1.1", "2606:4700:4700::1111"])).toEqual([
      "1.1.1.1",
      "2606:4700:4700::1111",
    ]);
  });

  it("drops a repeated resolver rather than sending it twice", () => {
    expect(normalizeNameservers(["1.1.1.1", "1.1.1.1"])).toEqual(["1.1.1.1"]);
  });

  it("treats an empty list as valid — that is how custom DNS is turned off", () => {
    expect(normalizeNameservers([])).toEqual([]);
  });

  it("refuses anything that is not a literal address", () => {
    expect(normalizeNameservers(["dns.google"])).toBeNull();
    expect(normalizeNameservers(["1.1.1"])).toBeNull();
    expect(normalizeNameservers(["1.1.1.256"])).toBeNull();
    expect(normalizeNameservers(["1.1.1.1", "nonsense"])).toBeNull();
  });

  it("refuses more than the router's own app offers", () => {
    const tooMany = ["1.1.1.1", "1.0.0.1", "8.8.8.8", "8.8.4.4", "9.9.9.9"];
    expect(tooMany.length).toBeGreaterThan(MAX_NAMESERVERS);
    expect(normalizeNameservers(tooMany)).toBeNull();
  });
});

describe("buildRouterConfigRequest", () => {
  it("names only the DNS fields, so no other setting rides along", () => {
    const request = buildRouterConfigRequest(TARGET, {
      kind: "customDns",
      nameservers: ["1.1.1.1", "1.0.0.1"],
    });
    expect(request).toEqual({
      targetId: TARGET,
      wifiSetConfig: {
        wifiConfig: { nameservers: ["1.1.1.1", "1.0.0.1"], applyNameservers: true },
      },
    });
    // The passphrase lives under `networks`, which this must never carry: it only
    // ever reads back masked, so resending it would write the mask.
    expect(Object.keys(request.wifiSetConfig!.wifiConfig)).toEqual([
      "nameservers",
      "applyNameservers",
    ]);
  });

  it("still sets the apply flag when clearing, so the router acts on the empty list", () => {
    const request = buildRouterConfigRequest(TARGET, { kind: "customDns", nameservers: [] });
    expect(request.wifiSetConfig!.wifiConfig).toEqual({ nameservers: [], applyNameservers: true });
  });

  it("names only the bypass fields, so no other setting rides along", () => {
    const request = buildRouterConfigRequest(TARGET, { kind: "bypass", enabled: true });
    expect(request).toEqual({
      targetId: TARGET,
      wifiSetConfig: { wifiConfig: { bypassMode: true, applyBypassMode: true } },
    });
    expect(Object.keys(request.wifiSetConfig!.wifiConfig)).toEqual([
      "bypassMode",
      "applyBypassMode",
    ]);
  });

  it("sends the apply flag when switching bypass off, not just when turning it on", () => {
    const request = buildRouterConfigRequest(TARGET, { kind: "bypass", enabled: false });
    expect(request.wifiSetConfig!.wifiConfig).toEqual({
      bypassMode: false,
      applyBypassMode: true,
    });
  });

  it("sends a factory reset as its own oneof arm, carrying no config with it", () => {
    // The router's only exit from bypass, and it must not smuggle a wifi write.
    expect(buildRouterConfigRequest(TARGET, { kind: "factoryReset" })).toEqual({
      targetId: TARGET,
      factoryReset: {},
    });
  });

  it("refuses a target that is not a router", () => {
    expect(() =>
      buildRouterConfigRequest("ut0158168c-42207c02-5946ca71", {
        kind: "customDns",
        nameservers: ["1.1.1.1"],
      }),
    ).toThrow(/invalid router target id/);
  });

  it("refuses a bad resolver rather than sending it", () => {
    expect(() =>
      buildRouterConfigRequest(TARGET, { kind: "customDns", nameservers: ["dns.google"] }),
    ).toThrow(/invalid DNS server address/);
  });
});

describe("buildRouterConfigRequest for the networks", () => {
  const RENAME = {
    kind: "networks" as const,
    change: {
      action: "edit" as const,
      domain: "lan",
      ssid: "Home",
      splitSsid: null,
      hidden: false,
      mode: "default" as const,
      password: "hunter2hunter2",
    },
    currentPasswords: [],
  };

  it("sends the networks block with the apply flag and nothing else", () => {
    const request = buildRouterConfigRequest(TARGET, RENAME, { networks: ROUTER_NETWORKS });
    expect(Object.keys(request.wifiSetConfig!.wifiConfig)).toEqual(["networks", "applyNetworks"]);
    expect(request.wifiSetConfig!.wifiConfig.applyNetworks).toBe(true);
  });

  it("refuses when the router reported no networks, rather than wiping them", () => {
    expect(() => buildRouterConfigRequest(TARGET, RENAME, { networks: [] })).toThrow(
      /routerNoNetworks/,
    );
  });
});

const MESH_ID = "Router-01000000000000000049375B";

/** Shaped like the router's own reply: the changed node plus a second one, and
 *  the router-assigned `incarnation` present on both. */
const MESH_CONFIGS = {
  [MESH_ID]: {
    displayName: "Mesh 1",
    auth: "MESH_AUTH_TRUSTED",
    hardwareVersion: "v2",
    incarnation: "4319674938922986994",
  },
  "Router-0100000000000000000ABCDE": {
    displayName: "Mesh 2",
    auth: "MESH_AUTH_TRUSTED",
    incarnation: "9876543210",
  },
};

describe("meshNameRefusal", () => {
  it("accepts any non-empty name", () => {
    expect(meshNameRefusal("Garage")).toBeNull();
  });

  it("refuses a name that is empty once trimmed", () => {
    expect(meshNameRefusal("   ")).toBe("errors.meshNameEmpty");
  });
});

describe("buildMeshConfigs", () => {
  const built = buildMeshConfigs(MESH_CONFIGS, MESH_ID, "Garage");

  it("changes only the named node's display name", () => {
    expect(built[MESH_ID].displayName).toBe("Garage");
    expect(built["Router-0100000000000000000ABCDE"].displayName).toBe("Mesh 2");
  });

  it("keeps the node's other fields", () => {
    expect(built[MESH_ID]).toMatchObject({ auth: "MESH_AUTH_TRUSTED", hardwareVersion: "v2" });
  });

  it("drops the router-assigned incarnation from every entry", () => {
    for (const entry of Object.values(built)) expect(entry).not.toHaveProperty("incarnation");
  });

  it("refuses a node the router has not reported", () => {
    expect(() => buildMeshConfigs(MESH_CONFIGS, "Router-000000000000000000000000", "X")).toThrow(
      /does not know this mesh node/,
    );
  });
});

describe("buildRouterConfigRequest for a mesh node name", () => {
  it("sends the meshConfigs map with the apply flag and nothing else", () => {
    const request = buildRouterConfigRequest(
      TARGET,
      { kind: "meshName", deviceId: MESH_ID, displayName: "Garage" },
      { meshConfigs: MESH_CONFIGS },
    );
    expect(Object.keys(request.wifiSetConfig!.wifiConfig)).toEqual([
      "meshConfigs",
      "applyMeshConfigs",
    ]);
    expect(request.wifiSetConfig!.wifiConfig.applyMeshConfigs).toBe(true);
  });

  it("trims the name before it is stored", () => {
    const request = buildRouterConfigRequest(
      TARGET,
      { kind: "meshName", deviceId: MESH_ID, displayName: "  Garage  " },
      { meshConfigs: MESH_CONFIGS },
    );
    const map = request.wifiSetConfig!.wifiConfig.meshConfigs as Record<
      string,
      { displayName: string }
    >;
    expect(map[MESH_ID].displayName).toBe("Garage");
  });

  it("refuses an empty name before the account is touched", () => {
    expect(() =>
      buildRouterConfigRequest(
        TARGET,
        { kind: "meshName", deviceId: MESH_ID, displayName: "  " },
        { meshConfigs: MESH_CONFIGS },
      ),
    ).toThrow(/meshNameEmpty/);
  });

  it("refuses a node the router did not report", () => {
    expect(() =>
      buildRouterConfigRequest(
        TARGET,
        { kind: "meshName", deviceId: "Router-000000000000000000000000", displayName: "X" },
        { meshConfigs: MESH_CONFIGS },
      ),
    ).toThrow(/does not know this mesh node/);
  });
});

describe("readRouterConfigContext", () => {
  const codec = {
    encodeRequest: () => new Uint8Array([1]),
    decodeResponse: () => ({
      wifiGetConfig: { wifiConfig: { networks: ROUTER_NETWORKS, meshConfigs: MESH_CONFIGS } },
    }),
  };
  const counting = () => {
    let sent = 0;
    return {
      gateway: async () => {
        sent += 1;
        return new Uint8Array();
      },
      count: () => sent,
    };
  };

  it("reads the networks for a networks change", async () => {
    const { gateway, count } = counting();
    const context = await readRouterConfigContext(
      {
        kind: "networks",
        change: { action: "remove", domain: "lan1" },
        currentPasswords: [],
      },
      codec,
      TARGET,
      gateway,
    );
    expect(count()).toBe(1);
    expect(context.networks).toHaveLength(1);
  });

  it("reads the mesh map for a mesh rename", async () => {
    const { gateway, count } = counting();
    const context = await readRouterConfigContext(
      { kind: "meshName", deviceId: MESH_ID, displayName: "Garage" },
      codec,
      TARGET,
      gateway,
    );
    expect(count()).toBe(1);
    expect(context.meshConfigs).toHaveProperty(MESH_ID);
  });

  it("spends no round trip on an update that does not need the current config", async () => {
    const { gateway, count } = counting();
    const context = await readRouterConfigContext(
      { kind: "customDns", nameservers: ["1.1.1.1"] },
      codec,
      TARGET,
      gateway,
    );
    expect(count()).toBe(0);
    expect(context).toEqual({});
  });
});
