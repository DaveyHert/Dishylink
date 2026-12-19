// Node-only: never import this from the browser bundle.

import { networkInterfaces } from "node:os";

export interface HostNetworkIdentity {
  macAddresses: string[];
  ipAddresses: string[];
  /** The router's id for this machine, learned from the roster on the router's
   *  own network. Unlike the addresses, it identifies this host from anywhere. */
  clientId?: number;
}

export function localNetworkIdentity(): HostNetworkIdentity {
  const interfaces = Object.values(networkInterfaces())
    .flatMap((entries) => entries ?? [])
    .filter((entry) => !entry.internal);
  return {
    macAddresses: [
      ...new Set(
        interfaces
          .map((entry) => entry.mac.toLowerCase())
          .filter((macAddress) => macAddress && macAddress !== "00:00:00:00:00:00"),
      ),
    ],
    ipAddresses: [
      ...new Set(interfaces.map((entry) => entry.address.replace(/^::ffff:/i, "").toLowerCase())),
    ],
  };
}

/** This host's addresses in the form core/routerEndpoint reads: IPv6 bare, IPv4
 *  with its prefix length ("10.3.8.207/16"). Read per call rather than once: a
 *  laptop that joins a different network gets different ones. */
export function ownAddresses(): string[] {
  return Object.values(networkInterfaces())
    .flatMap((entries) => entries ?? [])
    .filter((entry) => !entry.internal)
    .flatMap((entry) => (entry.family === "IPv6" ? entry.address : (entry.cidr ?? [])));
}

function splitCsv(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

function hostLanIpsFromEnv(env: NodeJS.Dict<string>): string[] {
  return splitCsv(env.HOST_LAN_IP).map((ip) => ip.replace(/^::ffff:/i, "").toLowerCase());
}

/**
 * Host identity injected from outside this process — used when the Node
 * process's own NICs are not the machine on the Starlink LAN (Docker Desktop
 * on a Mac runs in a VM). `HOST_LAN_IP` / `HOST_MAC` are comma-separated.
 */
export function identityFromEnv(
  env: NodeJS.Dict<string> = process.env,
): HostNetworkIdentity | null {
  // An address may carry a prefix length for the router search; matching this
  // host in the router's roster compares bare addresses.
  const ipAddresses = [...new Set(hostLanIpsFromEnv(env).map((ip) => ip.split("/")[0]))];
  const macAddresses = [...new Set(splitCsv(env.HOST_MAC).map((mac) => mac.toLowerCase()))];
  if (ipAddresses.length === 0 && macAddresses.length === 0) return null;
  return { ipAddresses, macAddresses };
}

/**
 * `HOST_LAN_IP` in the form core/routerEndpoint reads, as `ownAddresses` gives
 * this process's own. Written with its prefix length ("10.3.8.207/16"), an IPv4
 * address lets a container find a router moved to another of Starlink's subnets.
 */
export function routerSearchAddressesFromEnv(env: NodeJS.Dict<string> = process.env): string[] {
  return [
    ...new Set(hostLanIpsFromEnv(env).map((ip) => (ip.includes(":") ? ip.split("/")[0] : ip))),
  ];
}

/** Env identity if set, otherwise this process's own interfaces. */
export function resolveHostIdentity(env: NodeJS.Dict<string> = process.env): HostNetworkIdentity {
  return identityFromEnv(env) ?? localNetworkIdentity();
}
