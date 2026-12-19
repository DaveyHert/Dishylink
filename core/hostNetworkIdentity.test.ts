import { describe, it, expect } from "vitest";
import {
  identityFromEnv,
  resolveHostIdentity,
  routerSearchAddressesFromEnv,
} from "./hostNetworkIdentity";
import { presetRouterAddress } from "./routerEndpoint";

describe("identityFromEnv", () => {
  it("returns null when neither variable is set", () => {
    expect(identityFromEnv({})).toBeNull();
    expect(identityFromEnv({ HOST_LAN_IP: "", HOST_MAC: "  " })).toBeNull();
  });

  it("splits, trims, and lowercases a comma-separated list", () => {
    expect(
      identityFromEnv({
        HOST_LAN_IP: "192.168.1.45, ::ffff:10.0.0.2",
        HOST_MAC: "AA:BB:CC:DD:EE:FF, 11:22:33:44:55:66",
      }),
    ).toEqual({
      ipAddresses: ["192.168.1.45", "10.0.0.2"],
      macAddresses: ["aa:bb:cc:dd:ee:ff", "11:22:33:44:55:66"],
    });
  });

  it("accepts IPs or MACs alone", () => {
    expect(identityFromEnv({ HOST_LAN_IP: "192.168.1.45" })).toEqual({
      ipAddresses: ["192.168.1.45"],
      macAddresses: [],
    });
    expect(identityFromEnv({ HOST_MAC: "aa:bb:cc:dd:ee:ff" })).toEqual({
      ipAddresses: [],
      macAddresses: ["aa:bb:cc:dd:ee:ff"],
    });
  });
});

describe("an address given with its prefix length", () => {
  const env = { HOST_LAN_IP: "10.3.8.207/16, ::ffff:192.168.1.45/24, fd31:f2af:2ed9:10::5/64" };

  it("is matched against the roster bare", () => {
    expect(identityFromEnv(env)?.ipAddresses).toEqual([
      "10.3.8.207",
      "192.168.1.45",
      "fd31:f2af:2ed9:10::5",
    ]);
  });

  it("keeps the prefix length of an IPv4 address for the router search", () => {
    expect(routerSearchAddressesFromEnv(env)).toEqual([
      "10.3.8.207/16",
      "192.168.1.45/24",
      "fd31:f2af:2ed9:10::5",
    ]);
    expect(presetRouterAddress(routerSearchAddressesFromEnv(env)[0])).toBe("10.3.0.1");
  });

  it("finds no router subnet without one, or with a malformed one", () => {
    for (const address of routerSearchAddressesFromEnv({ HOST_LAN_IP: "10.3.8.207, 10.3.8.207/x" }))
      expect(presetRouterAddress(address)).toBeNull();
  });
});

describe("resolveHostIdentity", () => {
  it("prefers the env identity when one is set", () => {
    expect(resolveHostIdentity({ HOST_LAN_IP: "192.168.1.45" }).ipAddresses).toEqual([
      "192.168.1.45",
    ]);
  });
});
