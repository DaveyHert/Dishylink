import { isIP } from "node:net";

/**
 * Whether a request's `Origin` is this machine or the LAN — the dashboard is
 * reached both at localhost and, from a phone, at the host's private address, so
 * both have to pass. A missing Origin is a non-browser client (curl, a script),
 * which is not the drive-by case this guards.
 *
 * Its own module so a host published on every interface can apply it without
 * importing the recorder, whose loading claims the data directory.
 */
export function isLocalOrigin(origin?: string): boolean {
  if (!origin) return true;
  let parsed: URL;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:" && parsed.protocol !== "app:") {
    return false;
  }
  const hostname = parsed.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (!hostname) return false;
  if (hostname === "localhost" || hostname === "::1") return true;

  const ipVersion = isIP(hostname);
  if (ipVersion === 4) {
    if (/^127\./.test(hostname)) return true;
    // RFC1918 private ranges.
    if (/^10\./.test(hostname) || /^192\.168\./.test(hostname)) return true;
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(hostname)) return true;
    // CGNAT (100.64.0.0/10) and link-local (169.254.0.0/16).
    if (/^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(hostname)) return true;
    return /^169\.254\./.test(hostname);
  }
  if (ipVersion === 6) {
    // Loopback, ULA (fc00::/7), link-local (fe80::/10), or IPv4-mapped local IPv4.
    if (hostname === "::1" || /^f[cd][0-9a-f]{2}:/i.test(hostname)) return true;
    if (/^fe[89ab][0-9a-f]:/i.test(hostname)) return true;
    const mapped = hostname.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
    if (mapped) return isLocalOrigin(`http://${mapped[1]}`);
    return false;
  }

  // A bare DNS label with no dot (and no colon) is a local hostname, never a public site.
  if (!hostname.includes(".") && !hostname.includes(":")) return true;
  // Private LAN DNS suffixes only — intentionally excludes `*.ts.net`, which includes public Tailscale Funnel sites.
  return /\.(local|internal|home\.arpa)$/.test(hostname);
}

/** Whether a Host header names a loopback or LAN address (blocks DNS rebinding from public domains). */
export function isLocalHostHeader(host?: string): boolean {
  if (!host) return false;
  // Strip port carefully: IPv6 hosts are bracketed (`[::1]:8080`).
  const bare = host.startsWith("[")
    ? host.slice(1, host.indexOf("]") === -1 ? host.length : host.indexOf("]"))
    : host.replace(/:\d+$/, "");
  if (!bare) return false;
  return isLocalOrigin(`http://${bare.includes(":") ? `[${bare}]` : bare}`);
}
