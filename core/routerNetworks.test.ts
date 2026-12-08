import { describe, expect, it } from "vitest";
import { LocalizedError } from "./i18n/errors";
import {
  buildNetworksWrite,
  currentPasswordRefusal,
  modeChangeAllowed,
  networkChangeVisible,
  networksUpdateRefusal,
  newPasswordRefusal,
  passwordsNeeded,
  routerAddressForSubnet,
  splitSsidRefusal,
  ssidRefusal,
  subnetsAvailableTo,
  summarizeNetworks,
  SUBNET_PRESETS,
  type NetworkOptions,
  type NetworksUpdate,
} from "./routerNetworks";

const MASK = "•••••";
const BANDS = ["RF_2GHZ", "RF_5GHZ", "RF_5GHZ_HIGH"];

type Json = Record<string, unknown>;

function serviceSets(ssid: string, auth: string, extra: (band: string) => Json = () => ({})) {
  return BANDS.map((band, index) => ({
    bssid: `aa:bb:cc:dd:ee:0${index}`,
    ssid,
    band,
    ifaceName: `ra${index}`,
    [auth]: { password: MASK },
    ...extra(band),
  }));
}

/** The main network in the shape the router reported on 2026-12-07. */
const MAIN: Json = {
  ipv4: "192.168.1.1/24",
  basicServiceSets: serviceSets("StarL X", "authWpa2Wpa3"),
  domain: "lan",
  dhcpv4Start: 20,
  vlan: 100,
  dhcpv4LeaseDurationS: 3600,
  dhcpv4End: 254,
};

/** A network the official app added, in the shape the router reported the same day. */
const ADDED: Json = {
  ipv4: "192.168.2.1/24",
  basicServiceSets: serviceSets("Testing Dummy Network", "authWpa2"),
  domain: "lan1",
  dhcpv4Start: 20,
  vlan: 200,
  dhcpv4LeaseDurationS: 3600,
  dhcpv4End: 254,
};

/** Split, hidden and in Guest mode, as the router stored those on 2026-12-07. */
const GUEST_SPLIT_HIDDEN: Json = {
  ...ADDED,
  guest: true,
  basicServiceSets: serviceSets("DishyLink Test", "authWpa2", (band) => ({
    hidden: true,
    ...(band === "RF_2GHZ" ? { ssid: "DishyLink Test 2.4" } : {}),
  })),
};

const MAIN_PASSWORD = { domain: "lan", ssid: "StarL X", password: "hunter2hunter2" };
const ADDED_PASSWORD = {
  domain: "lan1",
  ssid: "Testing Dummy Network",
  password: "guest-pass-1",
};

const PLAIN: NetworkOptions = { ssid: "", splitSsid: null, hidden: false, mode: "default" };
const options = (overrides: Partial<NetworkOptions>): NetworkOptions => ({
  ...PLAIN,
  ...overrides,
});

const sets = (network: Json) => network.basicServiceSets as Json[];
const passwordsOf = (network: Json) =>
  sets(network).map(
    (set) => ((set.authWpa2 ?? set.authWpa2Wpa3) as { password: string } | undefined)?.password,
  );

function refusalOf(run: () => unknown): string | null {
  try {
    run();
    return null;
  } catch (error) {
    return error instanceof LocalizedError ? error.key : String(error);
  }
}

describe("ssidRefusal", () => {
  it("accepts an ordinary name", () => {
    expect(ssidRefusal("StarL X")).toBeNull();
  });

  it("refuses a name that is empty once trimmed", () => {
    expect(ssidRefusal("   ")).toBe("errors.networkNameEmpty");
  });

  it("counts bytes on the air rather than characters", () => {
    expect(ssidRefusal("x".repeat(32))).toBeNull();
    expect(ssidRefusal("é".repeat(17))).toBe("errors.networkNameTooLong");
  });
});

describe("splitSsidRefusal", () => {
  it("accepts no split at all", () => {
    expect(splitSsidRefusal("Home", null)).toBeNull();
  });

  it("refuses a 2.4 GHz name the same as the network's", () => {
    expect(splitSsidRefusal("Home", " Home ")).toBe("errors.networkSplitNameSame");
  });
});

describe("newPasswordRefusal", () => {
  it("holds a new passphrase to WPA2's bounds", () => {
    expect(newPasswordRefusal("short")).toBe("errors.networkPasswordLength");
    expect(newPasswordRefusal("x".repeat(64))).toBe("errors.networkPasswordLength");
    expect(newPasswordRefusal("x".repeat(63))).toBeNull();
  });

  it("refuses anything outside printable ASCII, the router's mask among it", () => {
    expect(newPasswordRefusal("••••••••")).toBe("errors.networkPasswordCharacters");
    expect(newPasswordRefusal("pässwörter")).toBe("errors.networkPasswordCharacters");
  });
});

describe("currentPasswordRefusal", () => {
  it("refuses the router's mask, however long", () => {
    expect(currentPasswordRefusal("••••••••")).toBe("errors.networkPasswordMasked");
  });

  it("accepts a passphrase set elsewhere that this app would not let someone choose", () => {
    expect(currentPasswordRefusal("pässwörter")).toBeNull();
  });
});

describe("summarizeNetworks", () => {
  it("lists one row per network, with its bands folded", () => {
    expect(summarizeNetworks([MAIN, ADDED])).toEqual([
      {
        domain: "lan",
        ssid: "StarL X",
        splitSsid: null,
        hidden: false,
        mode: "default",
        subnet: "192.168.1.1/24",
        bands: BANDS,
        main: true,
        editable: true,
        secured: true,
      },
      {
        domain: "lan1",
        ssid: "Testing Dummy Network",
        splitSsid: null,
        hidden: false,
        mode: "default",
        subnet: "192.168.2.1/24",
        bands: BANDS,
        main: false,
        editable: true,
        secured: true,
      },
    ]);
  });

  it("reads back the official app's split, hidden and Guest options", () => {
    expect(summarizeNetworks([GUEST_SPLIT_HIDDEN])[0]).toMatchObject({
      ssid: "DishyLink Test",
      splitSsid: "DishyLink Test 2.4",
      hidden: true,
      mode: "guest",
      editable: true,
    });
  });

  it("reads Auto mode from the network going down with the internet", () => {
    expect(summarizeNetworks([{ ...ADDED, disableWhenOffline: true }])[0].mode).toBe("auto");
  });

  it("does not offer a shape the official app never writes for editing", () => {
    const mixedNames = {
      ...MAIN,
      basicServiceSets: serviceSets("StarL X", "authWpa2Wpa3", (band) =>
        band === "RF_5GHZ_HIGH" ? { ssid: "Other" } : {},
      ),
    };
    expect(summarizeNetworks([mixedNames])[0].editable).toBe(false);
    expect(summarizeNetworks([{ ...ADDED, clientIsolation: true }])[0].editable).toBe(false);
  });
});

describe("passwordsNeeded", () => {
  it("asks once per other network, by its name, the edited one carrying its own", () => {
    expect(
      passwordsNeeded([MAIN, GUEST_SPLIT_HIDDEN], {
        action: "edit",
        domain: "lan",
        ...options({ ssid: "StarL X" }),
        password: "hunter2hunter2",
      }),
    ).toEqual([{ domain: "lan1", ssid: "DishyLink Test" }]);
  });

  it("asks for nothing when the only network is the one being edited", () => {
    expect(
      passwordsNeeded([MAIN], {
        action: "edit",
        domain: "lan",
        ...options({ ssid: "Home" }),
        password: "hunter2hunter2",
      }),
    ).toEqual([]);
  });

  it("does not ask for the password of the network being removed", () => {
    expect(passwordsNeeded([MAIN, ADDED], { action: "remove", domain: "lan1" })).toEqual([
      { domain: "lan", ssid: "StarL X" },
    ]);
  });
});

describe("subnetsAvailableTo", () => {
  it("keeps the presets in the official app's order, minus those another network holds", () => {
    expect(subnetsAvailableTo([MAIN, ADDED], "lan")).toEqual(
      SUBNET_PRESETS.filter((preset) => preset !== "192.168.2.1/24"),
    );
  });

  it("names the next free one for a new network", () => {
    expect(subnetsAvailableTo([MAIN], null)[0]).toBe("192.168.2.1/24");
  });
});

describe("buildNetworksWrite: add", () => {
  const update: NetworksUpdate = {
    kind: "networks",
    change: { action: "add", ...options({ ssid: "DishyLink Test" }), password: "guest-pass-1" },
    currentPasswords: [MAIN_PASSWORD],
  };
  const built = buildNetworksWrite([MAIN], update);

  it("adds a network shaped the way the official app adds one", () => {
    expect(built[1]).toEqual({
      ipv4: "192.168.2.1/24",
      domain: "lan1",
      vlan: 200,
      dhcpv4Start: 20,
      dhcpv4End: 254,
      dhcpv4LeaseDurationS: 3600,
      basicServiceSets: BANDS.map((band) => ({
        band,
        authWpa2: { password: "guest-pass-1" },
        ssid: "DishyLink Test",
      })),
    });
  });

  it("writes split, hidden and Guest the way the router stored them", () => {
    const [, added] = buildNetworksWrite([MAIN], {
      ...update,
      change: {
        action: "add",
        ...options({
          ssid: "DishyLink Test",
          splitSsid: "DishyLink Test 2.4",
          hidden: true,
          mode: "guest",
        }),
        password: "guest-pass-1",
      },
    });
    expect(added.guest).toBe(true);
    expect(added).not.toHaveProperty("disableWhenOffline");
    expect(sets(added).map((set) => [set.band, set.ssid, set.hidden])).toEqual([
      ["RF_2GHZ", "DishyLink Test 2.4", true],
      ["RF_5GHZ", "DishyLink Test", true],
      ["RF_5GHZ_HIGH", "DishyLink Test", true],
    ]);
  });

  it("sends the main network back on its real passphrase, never the mask", () => {
    expect(passwordsOf(built[0])).toEqual(["hunter2hunter2", "hunter2hunter2", "hunter2hunter2"]);
  });

  it("drops the router-assigned identifiers, which make the firmware discard the message", () => {
    for (const network of built)
      for (const set of sets(network)) {
        expect(set).not.toHaveProperty("bssid");
        expect(set).not.toHaveProperty("ifaceName");
      }
  });

  it("leaves the router's own reply untouched", () => {
    expect(sets(MAIN)[0]).toHaveProperty("bssid");
    expect(sets(MAIN)[0].authWpa2Wpa3).toEqual({ password: MASK });
  });

  it("takes the next domain, VLAN and subnet when one network was already added", () => {
    const third = buildNetworksWrite([MAIN, ADDED], {
      ...update,
      currentPasswords: [MAIN_PASSWORD, ADDED_PASSWORD],
    })[2];
    expect(third).toMatchObject({ ipv4: "192.168.3.1/24", domain: "lan2", vlan: 300 });
  });

  it("refuses a name another network already uses, the 2.4 GHz name included", () => {
    expect(
      refusalOf(() =>
        buildNetworksWrite([MAIN], {
          ...update,
          change: { action: "add", ...options({ ssid: "StarL X" }), password: "guest-pass-1" },
        }),
      ),
    ).toBe("errors.networkNameTaken");
    expect(
      refusalOf(() =>
        buildNetworksWrite([MAIN], {
          ...update,
          change: {
            action: "add",
            ...options({ ssid: "Guest", splitSsid: "StarL X" }),
            password: "guest-pass-1",
          },
        }),
      ),
    ).toBe("errors.networkNameTaken");
  });
});

describe("buildNetworksWrite: edit", () => {
  const rename: NetworksUpdate = {
    kind: "networks",
    change: {
      action: "edit",
      domain: "lan1",
      ...options({ ssid: "DishyLink Edited" }),
      password: "fresh-pass-2",
    },
    currentPasswords: [MAIN_PASSWORD],
  };

  it("renames every service set of the network and sets its passphrase", () => {
    const built = buildNetworksWrite([MAIN, ADDED], rename);
    expect(sets(built[1]).map((set) => set.ssid)).toEqual([
      "DishyLink Edited",
      "DishyLink Edited",
      "DishyLink Edited",
    ]);
    expect(passwordsOf(built[1])).toEqual(["fresh-pass-2", "fresh-pass-2", "fresh-pass-2"]);
    expect(passwordsOf(built[0])).toEqual(["hunter2hunter2", "hunter2hunter2", "hunter2hunter2"]);
  });

  it("switches Guest to Auto, and Auto back to Default, leaving no stale flag", () => {
    const auto = buildNetworksWrite([MAIN, GUEST_SPLIT_HIDDEN], {
      ...rename,
      change: { ...rename.change, mode: "auto" } as NetworksUpdate["change"],
    })[1];
    expect(auto).not.toHaveProperty("guest");
    expect(auto.disableWhenOffline).toBe(true);

    const plain = buildNetworksWrite([MAIN, { ...ADDED, disableWhenOffline: true }], rename)[1];
    expect(plain).not.toHaveProperty("guest");
    expect(plain).not.toHaveProperty("disableWhenOffline");
  });

  it("unsplits and unhides a network when both are switched off", () => {
    const built = buildNetworksWrite([MAIN, GUEST_SPLIT_HIDDEN], rename)[1];
    expect(sets(built).map((set) => set.ssid)).toEqual([
      "DishyLink Edited",
      "DishyLink Edited",
      "DishyLink Edited",
    ]);
    for (const set of sets(built)) expect(set).not.toHaveProperty("hidden");
  });

  it("moves the subnet of the edited network only", () => {
    const built = buildNetworksWrite([MAIN, ADDED], {
      ...rename,
      change: { ...rename.change, subnet: "192.168.3.1/24" } as NetworksUpdate["change"],
    });
    expect(built.map((network) => network.ipv4)).toEqual(["192.168.1.1/24", "192.168.3.1/24"]);
  });

  it("keeps the current subnet when none is given, even one outside the presets", () => {
    const [built] = buildNetworksWrite([{ ...MAIN, ipv4: "172.16.0.1/24" }], {
      kind: "networks",
      change: {
        action: "edit",
        domain: "lan",
        ...options({ ssid: "Home" }),
        password: "hunter2hunter2",
      },
      currentPasswords: [],
    });
    expect(built.ipv4).toBe("172.16.0.1/24");
  });

  it("refuses a subnet another network already holds", () => {
    expect(
      refusalOf(() =>
        buildNetworksWrite([MAIN, ADDED], {
          ...rename,
          change: { ...rename.change, subnet: "192.168.1.1/24" } as NetworksUpdate["change"],
        }),
      ),
    ).toBe("errors.networkSubnetTaken");
  });

  it("refuses rather than guess when a kept network's password was not supplied", () => {
    expect(
      refusalOf(() => buildNetworksWrite([MAIN, ADDED], { ...rename, currentPasswords: [] })),
    ).toBe("errors.networkPasswordMissing");
  });

  it("refuses when a password was typed for a network the router no longer has", () => {
    expect(
      refusalOf(() =>
        buildNetworksWrite([MAIN, ADDED], {
          ...rename,
          currentPasswords: [
            MAIN_PASSWORD,
            { domain: "lan2", ssid: "Gone", password: "gone-pass-3" },
          ],
        }),
      ),
    ).toBe("errors.networksChanged");
  });

  it("refuses when the password was typed for a name the network no longer carries", () => {
    expect(
      refusalOf(() =>
        buildNetworksWrite([MAIN, ADDED], {
          ...rename,
          currentPasswords: [{ ...MAIN_PASSWORD, ssid: "Old name" }],
        }),
      ),
    ).toBe("errors.networksChanged");
  });

  it("refuses to edit a network whose shape has not been verified", () => {
    expect(
      refusalOf(() => buildNetworksWrite([MAIN, { ...ADDED, clientIsolation: true }], rename)),
    ).toBe("errors.networkNotEditable");
  });

  it("refuses to send a secret it did not know to replace", () => {
    expect(
      refusalOf(() =>
        buildNetworksWrite([{ ...MAIN, captivePortal: { sharedSecret: MASK } }], {
          kind: "networks",
          change: { action: "add", ...options({ ssid: "Guest" }), password: "guest-pass-1" },
          currentPasswords: [MAIN_PASSWORD],
        }),
      ),
    ).toBe("errors.networkPasswordMasked");
  });

  it("leaves an external auth server's credential alone", () => {
    const withRadius = {
      ...MAIN,
      basicServiceSets: [
        {
          ...serviceSets("StarL X", "authWpa2")[1],
          authRadius: { server: "10.0.0.9", password: "radius-shared-secret" },
        },
      ],
    };
    const [built] = buildNetworksWrite([withRadius], {
      kind: "networks",
      change: {
        action: "edit",
        domain: "lan",
        ...options({ ssid: "StarL X" }),
        password: "hunter2hunter2",
      },
      currentPasswords: [],
    });
    expect(sets(built)[0]).toMatchObject({
      authWpa2: { password: "hunter2hunter2" },
      authRadius: { password: "radius-shared-secret" },
    });
  });
});

describe("at least one Default network", () => {
  it("refuses to move the only Default network to another mode", () => {
    expect(
      refusalOf(() =>
        buildNetworksWrite([MAIN], {
          kind: "networks",
          change: {
            action: "edit",
            domain: "lan",
            ...options({ ssid: "StarL X", mode: "guest" }),
            password: "hunter2hunter2",
          },
          currentPasswords: [],
        }),
      ),
    ).toBe("errors.networkNeedsDefault");
  });

  it("lets a network leave Default only while another one stays Default", () => {
    expect(modeChangeAllowed([MAIN], "lan")).toBe(false);
    expect(modeChangeAllowed([MAIN, ADDED], "lan")).toBe(true);
    expect(modeChangeAllowed([MAIN, GUEST_SPLIT_HIDDEN], "lan")).toBe(false);
    expect(modeChangeAllowed([MAIN], null)).toBe(true);
  });
});

describe("buildNetworksWrite: remove", () => {
  it("sends back every other network and drops the removed one", () => {
    const built = buildNetworksWrite([MAIN, ADDED], {
      kind: "networks",
      change: { action: "remove", domain: "lan1" },
      currentPasswords: [MAIN_PASSWORD],
    });
    expect(built.map((network) => network.domain)).toEqual(["lan"]);
    expect(passwordsOf(built[0])).toEqual(["hunter2hunter2", "hunter2hunter2", "hunter2hunter2"]);
  });

  it("refuses to remove the main network", () => {
    expect(
      refusalOf(() =>
        buildNetworksWrite([MAIN, ADDED], {
          kind: "networks",
          change: { action: "remove", domain: "lan" },
          currentPasswords: [ADDED_PASSWORD],
        }),
      ),
    ).toBe("errors.networkMainRemoval");
  });
});

describe("networksUpdateRefusal", () => {
  it("refuses a subnet the official app does not offer", () => {
    expect(
      networksUpdateRefusal({
        kind: "networks",
        change: {
          action: "edit",
          domain: "lan",
          ...options({ ssid: "StarL X" }),
          password: "hunter2hunter2",
          subnet: "172.16.0.1/24",
        },
        currentPasswords: [],
      }),
    ).toBe("errors.networkSubnetUnsupported");
  });

  it("refuses a mode the official app does not offer", () => {
    expect(
      networksUpdateRefusal({
        kind: "networks",
        change: {
          action: "add",
          ...options({ ssid: "Guest" }),
          mode: "isolated",
          password: "guest-pass-1",
        },
        currentPasswords: [],
      } as unknown as NetworksUpdate),
    ).toBe("errors.networksRequestInvalid");
  });

  it("refuses a request whose shape is wrong", () => {
    expect(
      networksUpdateRefusal({
        kind: "networks",
        change: { action: "rename" },
        currentPasswords: [],
      } as unknown as NetworksUpdate),
    ).toBe("errors.networksRequestInvalid");
  });
});

describe("networkChangeVisible", () => {
  it("sees an added network with its options", () => {
    const change = {
      action: "add" as const,
      ...options({
        ssid: "DishyLink Test",
        splitSsid: "DishyLink Test 2.4",
        hidden: true,
        mode: "guest",
      }),
      password: "x",
    };
    expect(networkChangeVisible(change, [MAIN, GUEST_SPLIT_HIDDEN])).toBe(true);
    expect(networkChangeVisible({ ...change, mode: "auto" }, [MAIN, GUEST_SPLIT_HIDDEN])).toBe(
      false,
    );
    expect(networkChangeVisible(change, [MAIN])).toBe(false);
  });

  it("sees a rename and a subnet move on the edited network only", () => {
    const change = {
      action: "edit" as const,
      domain: "lan1",
      ...options({ ssid: "Testing Dummy Network" }),
      password: "guest-pass-1",
      subnet: "192.168.3.1/24",
    };
    expect(networkChangeVisible(change, [MAIN, { ...ADDED, ipv4: "192.168.3.1/24" }])).toBe(true);
    expect(networkChangeVisible(change, [MAIN, ADDED])).toBe(false);
  });

  it("sees a removal once the network is gone, and not before", () => {
    const change = { action: "remove" as const, domain: "lan1" };
    expect(networkChangeVisible(change, [MAIN])).toBe(true);
    expect(networkChangeVisible(change, [MAIN, ADDED])).toBe(false);
  });
});

describe("routerAddressForSubnet", () => {
  it("names the address the router will answer on", () => {
    expect(routerAddressForSubnet("192.168.2.1/24")).toBe("192.168.2.1");
    expect(routerAddressForSubnet("10.3.0.1/16")).toBe("10.3.0.1");
  });
});
