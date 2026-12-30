// Starlink's content filter is the custom DNS setting under another name.
// https://starlink.com/support/article/1542bce8-8fa4-158f-5880-2dd366dec075

import { expandIpv6 } from "./ipAddress";

export type ContentFilter = "off" | "malware" | "malwareAndAdult";

/** https://developers.cloudflare.com/1.1.1.1/setup/#1111-for-families */
export const CONTENT_FILTER_SERVERS: Record<ContentFilter, readonly string[]> = {
  off: [],
  malware: ["1.1.1.2", "1.0.0.2", "2606:4700:4700::1112", "2606:4700:4700::1002"],
  malwareAndAdult: ["1.1.1.3", "1.0.0.3", "2606:4700:4700::1113", "2606:4700:4700::1003"],
};

const canonical = (address: string): string =>
  expandIpv6(address)
    ?.map((group) => parseInt(group, 16).toString(16))
    .join(":") ?? address.trim();

/** Null for someone's own servers. Any subset of a filter's servers counts. */
export function contentFilterFor(nameservers: readonly string[]): ContentFilter | null {
  if (nameservers.length === 0) return "off";
  const matches = (filter: ContentFilter) => {
    const servers = new Set(CONTENT_FILTER_SERVERS[filter].map(canonical));
    return nameservers.every((address) => servers.has(canonical(address)));
  };
  return matches("malware") ? "malware" : matches("malwareAndAdult") ? "malwareAndAdult" : null;
}
