// Host-agnostic client for the user's own starlink.com account. It holds the
// session cookie, refreshes the short-lived Access.V1 token, and serves the
// /cloud/* routes the UI reads. The transport (fetch) and the cookie store are
// injected, so each host binds its own: the dev server a file + Node fetch, the
// Electron main process the OS keychain + net.fetch, the extension chrome.cookies.
//
// This is separate from the historian on purpose: cloud data needs only the
// internet and a cookie, and must not depend on the dish poller's health.

import { GrpcWebError, grpcWebUnaryCall } from "../core/grpcWeb";
import type { DishConfigJson } from "../core/dishClient";
import type { RouterClientUpdate } from "../core/routerClientUpdate";
import {
  meshNameRefusal,
  normalizeNameservers,
  type RouterConfigUpdate,
} from "../core/routerConfigUpdate";
import { networksUpdateRefusal } from "../core/routerNetworks";
import { LocalizedError } from "../core/i18n/errors";

const AUTH_URL = "https://api.starlink.com/auth-rp/auth/user";
const API = "https://starlink.com/api";
const DEVICE_HANDLE = `${API}/SpaceX.API.Device.Device/Handle`;
const REFRESH_TTL_MS = 60_000; // the Access.V1 token is short-lived; refresh at most this often
const IDS_TTL_MS = 5 * 60_000; // account/service-line numbers change ~never; cache across routes
/** Whether a refused write may simply be sent again. A networks change carries a
 *  `networks` block read before the first try, so repeating it would write back
 *  a snapshot that is no longer current; the others name one field and nothing
 *  else, so sending the same value twice is the same as sending it once. */
function retriesWhenMissing(update: RouterConfigUpdate): boolean {
  return update.kind === "bypass" || update.kind === "customDns" || update.kind === "factoryReset";
}

/** The account has not named a router this write could target. Nothing is wrong
 *  with the session or the connection: the telemetry feed is momentarily empty,
 *  and it fills in again on its own — so this must not read as a fault. */
export class ControllerUnknownError extends Error {
  constructor() {
    super("Starlink has not reported a router on this account yet");
    this.name = "ControllerUnknownError";
  }
}

/** The account session is gone or expired — the UI must prompt a reconnect, NOT
 *  show a generic "check your internet". Distinct from a real upstream fault. */
export class SessionExpiredError extends Error {
  constructor() {
    super("Starlink session expired or not connected");
    this.name = "SessionExpiredError";
  }
}

/** A failure raised by the write itself rather than by anything leading up to it.
 *  Carried on the error because a session miss retries the whole attempt, and a
 *  flag set by an earlier one would still be standing. */
class DispatchFailure extends Error {
  constructor(readonly reason: unknown) {
    super("router config write failed");
    this.name = "DispatchFailure";
  }
}

export interface CloudResult {
  status: number;
  body: unknown;
}

export interface CloudHandlerOptions {
  /** Injected for tests / non-Node hosts; defaults to global fetch. */
  fetch?: typeof fetch;
  /** Cookie persistence — host-wired (dev: a file; Electron: the OS keychain).
   *  Absent readCookie means "no session", so the UI reads as not connected. */
  readCookie?: () => string | null;
  writeCookie?: (cookie: string) => void;
  clearCookie?: () => void;
  /** How long to let a just-installed session settle before the one retry. On the
   *  extension the cookie rides a declarativeNetRequest rule, and a rule set
   *  microseconds earlier is not reliably applied to the very next worker fetch;
   *  the pause gives it a beat to take. Injected so tests retry without waiting. */
  retryDelayMs?: number;
  /** Maximum time for each remote router mutation attempt. */
  deviceCallTimeoutMs?: number;
  /** How long to wait for a device session to come back before trying again.
   *  Injected so tests retry without waiting. */
  deviceRetryDelayMs?: number;
  /** Drop the transport's own cached state, for hosts that keep any. */
  forgetHosts?: () => void;
  /** Trusted host callback: reads what the write must preserve — through the same
   *  gateway, against the target this handler resolved from the account — and
   *  encodes exactly one client update. Renderer-provided protobuf is never
   *  accepted. Touching no LAN is what lets a bypassed router, invisible on the
   *  local network by definition, still have its devices paused and renamed. */
  prepareDeviceUpdate?: (
    update: RouterClientUpdate,
    targetId: string,
    callGateway: (requestBytes: Uint8Array) => Promise<Uint8Array>,
  ) => Promise<Uint8Array>;
  /** Trusted host callback: reads the local dish's identity and encodes exactly
   *  one config change. Renderer-provided protobuf is never accepted. */
  prepareDishConfigUpdate?: (changes: DishConfigJson) => Promise<Uint8Array>;
  /** Trusted host callback: encodes exactly one router config change against the
   *  target this handler resolved from the account. Unlike the callbacks above it
   *  reads nothing from the LAN, which is what lets a bypassed router — invisible
   *  on the local network by definition — still be configured. */
  prepareRouterConfigUpdate?: (
    update: RouterConfigUpdate,
    targetId: string,
    /** Sends one encoded request through the same authenticated gateway and
     *  returns the raw reply. A networks change needs it: the write has to carry
     *  the network block the router currently reports. */
    callGateway: (requestBytes: Uint8Array) => Promise<Uint8Array>,
  ) => Promise<Uint8Array>;
  /** Trusted host callback: reads the connected-device roster through the same
   *  gateway — the one reader that answers away from home, and for a router the
   *  LAN cannot see. */
  readRouterClients?: (
    targetId: string,
    callGateway: (requestBytes: Uint8Array) => Promise<Uint8Array>,
  ) => Promise<unknown[]>;
  /** Trusted host callback: reads the router's whole WiFi config through the same
   *  gateway — SSIDs, mesh nodes, saved device names. */
  readRouterConfig?: (
    targetId: string,
    callGateway: (requestBytes: Uint8Array) => Promise<Uint8Array>,
  ) => Promise<unknown>;
  /** Optional router IDs currently reported by the connected local dish, used
   *  on multi-kit accounts to prefer the router belonging to the active dish. */
  preferredRouterIds?: () => readonly string[];
}

/** The durable half of the session — without it a token refresh can't happen, so
 *  a session missing it is definitely not usable. */
const SSO_COOKIE_RE = /Starlink\.Com\.Sso=/;

const PRE_CONNECT_CODES = new Set(["ENOTFOUND", "EAI_AGAIN", "ECONNREFUSED"]);

function isPreConnectFailure(error: unknown): boolean {
  const held = error as { code?: string; cause?: { code?: string } };
  const code = held?.cause?.code ?? held?.code;
  return code !== undefined && PRE_CONNECT_CODES.has(code);
}

/** Every Set-Cookie on a response. A browser's fetch hides them (the extension
 *  leans on the browser's own jar instead), so there this is always empty. */
function setCookiesOf(response: Response): string[] {
  const headers = response.headers as Headers & { getSetCookie?: () => string[] };
  if (typeof headers.getSetCookie === "function") return headers.getSetCookie();
  const single = headers.get("set-cookie");
  return single ? [single] : [];
}

function isExpiredCookie(attributes: readonly string[], nowMs: number): boolean {
  let expiresMs: number | null = null;
  for (const attribute of attributes) {
    const separator = attribute.indexOf("=");
    if (separator < 0) continue;
    const key = attribute.slice(0, separator).trim().toLowerCase();
    const value = attribute.slice(separator + 1).trim();
    // Max-Age outranks Expires when both are set.
    if (key === "max-age") return Number(value) <= 0;
    if (key === "expires") expiresMs = Date.parse(value);
  }
  return expiresMs !== null && Number.isFinite(expiresMs) && expiresMs <= nowMs;
}

/**
 * Apply a response's Set-Cookies to a Cookie header the way a browser's jar would:
 * same name replaces, a new name is added, an expired one is removed. Starlink
 * splits a token too large for one cookie into a `chunks-N` marker plus
 * `…C1`…`CN` pieces, all re-sent on every refresh; keeping only the marker pairs
 * it with stale pieces, which the account API rejects.
 */
export function mergeSetCookies(
  cookieHeader: string,
  setCookies: readonly string[],
  nowMs: number = Date.now(),
): string {
  if (setCookies.length === 0) return cookieHeader;
  const jar = new Map<string, string>();
  for (const part of cookieHeader.split(";")) {
    const separator = part.indexOf("=");
    if (separator <= 0) continue;
    jar.set(part.slice(0, separator).trim(), part.slice(separator + 1).trim());
  }
  for (const line of setCookies) {
    const [pair, ...attributes] = line.split(";");
    const separator = pair.indexOf("=");
    if (separator <= 0) continue;
    const name = pair.slice(0, separator).trim();
    if (isExpiredCookie(attributes, nowMs)) jar.delete(name);
    else jar.set(name, pair.slice(separator + 1).trim());
  }
  return [...jar].map(([name, value]) => `${name}=${value}`).join("; ");
}

/** Answered wherever a router has to be named, so every surface says the same
 *  waitable thing rather than reporting an outage. */
const NO_CONTROLLER: CloudResult = {
  status: 503,
  body: {
    error: "router_not_reported",
    message:
      "Starlink hasn't reported your router yet, so there's nothing to send this to. Try again once it checks in.",
  },
};

const NOT_CONNECTED: CloudResult = {
  status: 428,
  body: {
    error: "not_connected",
    message: "An authorized account is required — sign in to use this feature.",
  },
};

/** Finite number or undefined — a missing legend field yields Number(undefined)
 *  = NaN, which otherwise leaks to the UI as "NaN%"/"NaN". */
function num(value: unknown): number | undefined {
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

/** Per-device live stats from the telemetry feed, keyed by full DeviceId
 *  ("ut<uuid>" for dishes, "Router-<hex>" for routers). The service-line detail
 *  carries none of this (software/hardware version, uptime, clients, hops,
 *  bypass) nor the freshness timestamp the online/offline dot needs. Exported
 *  for direct testing of the missing-field / NaN-guard behaviour. */
export function deviceTelemetryFrom(telemetry: unknown): Record<string, Record<string, unknown>> {
  const out: Record<string, Record<string, unknown>> = {};
  const data = (
    telemetry as {
      data?: { columnNamesByDeviceType?: Record<string, string[]>; values?: unknown[][] };
    }
  )?.data;
  if (!data?.values || !data.columnNamesByDeviceType) return out;
  for (const row of data.values) {
    const kind = row[0];
    const legend: string[] | undefined = data.columnNamesByDeviceType[kind as string];
    if (!legend) continue;
    const get = (name: string): unknown => row[legend.indexOf(name)];
    const id = String(get("DeviceId") ?? "");
    if (!id) continue;
    const timestampMs = (num(get("UtcTimestampNs")) ?? 0) / 1e6;
    if (kind === "u") {
      out[id] = {
        kind: "dish",
        timestampMs,
        softwareVersion: get("RunningSoftwareVersion"),
        uptimeS: num(get("Uptime")),
        obstructionPct: num(get("ObstructionPercentTime")),
        signalQuality: num(get("SignalQuality")),
      };
    } else if (kind === "r") {
      out[id] = {
        kind: "router",
        timestampMs,
        hardwareVersion: get("WifiHardwareVersion"),
        softwareVersion: get("WifiSoftwareVersion"),
        uptimeS: num(get("WifiUptimeS")),
        clients: num(get("Clients")),
        hops: num(get("WifiHopsFromController")),
        isRepeater: get("WifiIsRepeater") === true,
        isBypassed: get("WifiIsBypassed") === true,
      };
    }
  }
  return out;
}

interface ServiceLineResult {
  serviceLineNumber?: string;
  accountReferenceId?: string;
  active?: boolean;
}

function isAuthRefusalStatus(status: number): boolean {
  return status === 401 || status === 403 || (status >= 300 && status < 400);
}

/** Host-agnostic cloud client: holds the session cookie + short-lived-token
 *  refresh and serves the /cloud/* routes. State is per-instance so tests get a
 *  clean client each time. */
export function createCloudHandler(options: CloudHandlerOptions = {}) {
  const rawFetch = options.fetch ?? fetch;
  // Never automatically follow redirects on authenticated Starlink requests:
  // cookies must never be replayed to a redirected host, and a 3xx login
  // redirect means the session is expired.
  const doFetch: typeof fetch = (input, init) => rawFetch(input, { ...init, redirect: "manual" });
  const readCookie = options.readCookie ?? (() => null);
  const writeCookie = options.writeCookie ?? (() => {});
  const clearCookie = options.clearCookie ?? (() => {});
  const retryDelayMs = options.retryDelayMs ?? 150;
  const deviceCallTimeoutMs = options.deviceCallTimeoutMs ?? 15_000;
  // Spaces the one retry past the 6s blink measured on hardware: with a refusal's
  // own ~1.2s counted, the second and last attempt goes out at roughly 6.2s.
  const deviceRetryDelayMs = options.deviceRetryDelayMs ?? 5_000;
  const prepareDeviceUpdate = options.prepareDeviceUpdate;
  const prepareDishConfigUpdate = options.prepareDishConfigUpdate;
  const prepareRouterConfigUpdate = options.prepareRouterConfigUpdate;
  const readRouterClients = options.readRouterClients;
  const readRouterConfig = options.readRouterConfig;
  const forgetHosts = options.forgetHosts;
  const preferredRouterIds = options.preferredRouterIds;

  let sessionEpoch = 0;
  let cachedCookie: string | null = null;
  let cachedAt = 0;
  let refreshInFlight: Promise<string | null> | null = null;
  let cachedIds: { acc: string; sl: string } | null = null;
  let cachedIdsAt = 0;
  let cachedControllerId: string | null = null;
  let cachedControllerIdAt = 0;
  let deviceMutationTail: Promise<void> = Promise.resolve();

  function forgetSession() {
    cachedCookie = null;
    cachedAt = 0;
    refreshInFlight = null;
    cachedIds = null;
    cachedIdsAt = 0;
    cachedControllerId = null;
    cachedControllerIdAt = 0;
  }

  /** Everything a restart would drop. A device the gateway says it cannot reach
   *  is the one case where our own cached answers are the likelier fault: a
   *  target learned during a flip can name a mesh node that is never connected,
   *  and no amount of asking again fixes an id. */
  function forgetEverythingLearned(): void {
    forgetSession();
    forgetHosts?.();
  }

  /** Swap in a freshly-minted Access.V1 (the webagg/telemetryagg calls 401
   *  without it). `force` busts the 60s cache after a mid-flight token expiry.
   *  Concurrent callers share one in-flight refresh so opening a surface fires
   *  one auth/user. */
  async function freshCookie(force = false, abortSignal?: AbortSignal): Promise<string | null> {
    const epoch = sessionEpoch;
    const base = readCookie();
    if (!base) return null;
    if (!force && cachedCookie && Date.now() - cachedAt < REFRESH_TTL_MS) return cachedCookie;
    if (!force && refreshInFlight && !abortSignal) return refreshInFlight;

    const refresh = (async () => {
      const authResponse = await doFetch(AUTH_URL, {
        headers: { cookie: base },
        signal: abortSignal,
      });
      // If sign-out or account switch happened while this refresh was in flight,
      // never resurrect the old session onto disk or into memory.
      if (epoch !== sessionEpoch) throw new SessionExpiredError();
      // A dead SSO session answers the refresh itself with 401/403 (or a 3xx
      // login redirect) — that's a reconnect, not an upstream failure.
      if (isAuthRefusalStatus(authResponse.status)) {
        forgetSession();
        throw new SessionExpiredError();
      }
      const merged = mergeSetCookies(base, setCookiesOf(authResponse));
      // Persisted so the next launch starts from what Starlink last issued. A
      // store that can't be written still leaves this session working from memory.
      if (merged !== base) {
        try {
          writeCookie(merged);
        } catch {
          // keep going on the in-memory copy
        }
      }
      cachedCookie = merged;
      cachedAt = Date.now();
      return cachedCookie;
    })();

    // Bounded mutations use their own abortable refresh rather than inheriting
    // an unrelated, potentially stalled shared read request.
    if (abortSignal) return refresh;
    const tracked = refresh.finally(() => {
      if (refreshInFlight === tracked) refreshInFlight = null;
    });
    refreshInFlight = tracked;
    return tracked;
  }

  /** Run a sequence of cloud calls with a valid token, healing one transient
   *  session miss. A SessionExpiredError is raised both when the short-lived token
   *  ages out mid-flight and when the session cookie has not yet reached this
   *  fetch — the extension delivers it via a rule that lands a beat after it is
   *  set, so a just-connected account or a just-woken worker misses the first
   *  auth/user. The recovery is the same for both: pause, force one fresh refresh,
   *  and try once more. A genuinely dead session throws again on that retry and
   *  surfaces as not-connected. The initial refresh is inside the retry because
   *  that first auth/user is exactly where the late cookie bites. */
  async function withFreshCookie<T>(
    run: (cookie: string) => Promise<T>,
    abortSignal?: AbortSignal,
  ): Promise<T> {
    const epoch = sessionEpoch;
    const attempt = async (force: boolean): Promise<T> => {
      if (epoch !== sessionEpoch) throw new SessionExpiredError();
      const cookie = await freshCookie(force, abortSignal);
      if (!cookie || epoch !== sessionEpoch) throw new SessionExpiredError();
      return run(cookie);
    };
    try {
      return await attempt(false);
    } catch (error) {
      if (!(error instanceof SessionExpiredError) || epoch !== sessionEpoch) throw error;
      if (retryDelayMs > 0) await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
      return attempt(true);
    }
  }

  async function apiGet(path: string, cookie: string, abortSignal?: AbortSignal): Promise<unknown> {
    const response = await doFetch(`${API}${path}`, {
      headers: { cookie, accept: "application/json" },
      signal: abortSignal,
    });
    if (isAuthRefusalStatus(response.status)) throw new SessionExpiredError();
    if (!response.ok) throw new Error(`GET ${path} → HTTP ${response.status}`);
    return response.json();
  }

  async function apiPost(
    path: string,
    cookie: string,
    body: unknown,
    abortSignal?: AbortSignal,
  ): Promise<unknown> {
    const response = await doFetch(`${API}${path}`, {
      method: "POST",
      headers: { cookie, accept: "application/json", "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: abortSignal,
    });
    if (isAuthRefusalStatus(response.status)) throw new SessionExpiredError();
    if (!response.ok) throw new Error(`POST ${path} → HTTP ${response.status}`);
    return response.json();
  }

  /** Account identity lives on the auth host, not the /api proxy. */
  async function fetchIdentity(cookie: string): Promise<unknown> {
    const response = await doFetch(AUTH_URL, { headers: { cookie, accept: "application/json" } });
    if (isAuthRefusalStatus(response.status)) throw new SessionExpiredError();
    if (!response.ok) throw new Error(`auth/user → HTTP ${response.status}`);
    return response.json();
  }

  /** Identity is optional to the account panel — a dead session must still leave
   *  plan and address readable — but a transient miss while a just-connected
   *  session settles should heal rather than leave Name/Email blank until a manual
   *  reload. A session miss retries once behind a forced token refresh, the same
   *  recovery withFreshCookie gives the calls that aren't wrapped here; only a
   *  genuine failure degrades to null. Hosts that rotate their token out of band
   *  (the extension re-reads the cookie jar the auth call repopulates) finish this
   *  heal on their own follow-up read. */
  async function resilientIdentity(cookie: string): Promise<unknown | null> {
    try {
      return await fetchIdentity(cookie);
    } catch (error) {
      if (!(error instanceof SessionExpiredError)) return null;
      if (retryDelayMs > 0) await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
      const refreshed = await freshCookie(true).catch(() => null);
      if (!refreshed) return null;
      return fetchIdentity(refreshed).catch(() => null);
    }
  }

  /** Resolve the account number + primary service line the UI hangs everything
   *  off. Cached briefly so /cloud/account and /cloud/usage don't each re-list. */
  async function resolveIds(
    cookie: string,
    abortSignal?: AbortSignal,
    epoch = sessionEpoch,
  ): Promise<{ acc: string; sl: string }> {
    if (epoch === sessionEpoch && cachedIds && Date.now() - cachedIdsAt < IDS_TTL_MS) {
      return cachedIds;
    }
    const list = (await apiGet(
      "/webagg/v2/accounts/service-lines?limit=100&page=0&isConverting=false&serviceAddressId=&onlyActive=false&searchString=&onlyNoUts=false",
      cookie,
      abortSignal,
    )) as { content?: { results?: ServiceLineResult[] } };
    const results = list.content?.results ?? [];
    const chosen =
      results.find(
        (entry) => entry.active === true && entry.serviceLineNumber && entry.accountReferenceId,
      ) ?? results.find((entry) => entry.serviceLineNumber && entry.accountReferenceId);
    if (!chosen?.serviceLineNumber || !chosen?.accountReferenceId) {
      throw new Error("no service line on this account");
    }
    const resolved = { acc: chosen.accountReferenceId, sl: chosen.serviceLineNumber };
    if (epoch === sessionEpoch) {
      cachedIds = resolved;
      cachedIdsAt = Date.now();
    }
    return resolved;
  }

  /**
   * The router to configure, named by the account rather than by the LAN.
   *
   * A mesh node reports as a router too, so the id cannot simply be "the one
   * router on the account" — this kit has two. `WifiHopsFromController` is what
   * separates them: the controller is zero hops from itself, and every node sits
   * behind it. Sourcing this from telemetry rather than the local router is the
   * whole reason a bypassed kit, which answers nothing on the LAN, can still be
   * configured.
   */
  async function resolveControllerId(
    cookie: string,
    abortSignal?: AbortSignal,
    /** Reads may reuse a recent answer. A write may not: the id is learned from a
     *  telemetry snapshot, and the snapshot taken during a flip can omit the
     *  controller and name only a mesh node, which is never connected. Cached,
     *  that answer outlives the flip and refuses every write behind it. The
     *  correction costs one call on a deliberate, rare action. */
    cached = true,
  ): Promise<string> {
    const epoch = sessionEpoch;
    if (cached && cachedControllerId && Date.now() - cachedControllerIdAt < IDS_TTL_MS) {
      return cachedControllerId;
    }
    const { acc } = await resolveIds(cookie, abortSignal, epoch);
    const telemetry = await apiPost(
      "/device-data/cache/v1/telemetry",
      cookie,
      { accountNumber: acc },
      abortSignal,
    );
    const controllerId = rememberController(telemetry, true, epoch);
    if (!controllerId) throw new ControllerUnknownError();
    return controllerId;
  }

  /** Caches the controller named by any telemetry reply, so a write prepared over
   *  a network it is about to take down needs one round trip fewer.
   *
   *  `lastResort` is only for a caller about to write: a lone router in a reply
   *  is used for that single call without polluting the 5-minute cache, so a
   *  transient mesh-only snapshot cannot poison later calls. */
  function rememberController(
    telemetry: unknown,
    lastResort = false,
    epoch = sessionEpoch,
  ): string | null {
    const routers = Object.entries(deviceTelemetryFrom(telemetry)).filter(
      ([, device]) => device.kind === "router",
    );
    const preferred = new Set(preferredRouterIds?.() ?? []);
    const matchedPreferred =
      preferred.size > 0
        ? (routers.find(([id, device]) => preferred.has(id) && device.hops === 0) ??
          routers.find(([id]) => preferred.has(id)))
        : undefined;
    const confident = matchedPreferred ?? routers.find(([, device]) => device.hops === 0);
    if (confident) {
      if (epoch === sessionEpoch) {
        cachedControllerId = confident[0];
        cachedControllerIdAt = Date.now();
      }
      return confident[0];
    }
    if (lastResort && routers.length === 1) return routers[0]![0];
    return null;
  }

  /** Run one bounded read against the account's controller: resolve the target,
   *  hand the callback a gateway bound to a fresh token, and let a session miss
   *  heal the way every other call here does. */
  async function withRouterGateway<T>(
    run: (
      targetId: string,
      callGateway: (requestBytes: Uint8Array) => Promise<Uint8Array>,
    ) => Promise<T>,
  ): Promise<T> {
    const abortSignal = AbortSignal.timeout(deviceCallTimeoutMs);
    return withFreshCookie(async (cookie) => {
      const targetId = await resolveControllerId(cookie, abortSignal);
      return run(targetId, (requestBytes) =>
        grpcWebUnaryCall(DEVICE_HANDLE, requestBytes, abortSignal, {
          fetch: doFetch,
          headers: { cookie },
        }),
      );
    }, abortSignal);
  }

  /** `route` is the path without query, e.g. "/cloud/account". */
  async function handle(route: string): Promise<CloudResult> {
    if (!readCookie()) return NOT_CONNECTED;
    try {
      if (route === "/cloud/account") {
        const body = await withFreshCookie(async (cookie) => {
          const epoch = sessionEpoch;
          const { acc, sl } = await resolveIds(cookie, undefined, epoch);
          const [identity, serviceLine, telemetry] = await Promise.all([
            resilientIdentity(cookie),
            apiGet(`/webagg/v2/accounts/service-line/${sl}`, cookie),
            apiPost("/device-data/cache/v1/telemetry", cookie, { accountNumber: acc }).catch(
              () => null,
            ),
          ]);
          if (telemetry) rememberController(telemetry, false, epoch);
          return { identity, serviceLine, deviceTelemetry: deviceTelemetryFrom(telemetry) };
        });
        return { status: 200, body };
      }
      if (route === "/cloud/usage") {
        const body = await withFreshCookie(async (cookie) => {
          const { acc, sl } = await resolveIds(cookie);
          return apiGet(
            `/telemetryagg/v1/data-usage/account/${acc}/service-line/${sl}/annotated`,
            cookie,
          );
        });
        return { status: 200, body };
      }
      if (route === "/cloud/telemetry") {
        const body = await withFreshCookie(async (cookie) => {
          const { acc } = await resolveIds(cookie);
          return apiPost("/device-data/cache/v1/telemetry", cookie, { accountNumber: acc });
        });
        return { status: 200, body };
      }
      // The roster the LAN normally serves, sourced from the account instead. It
      // is the same list — the router reports its devices to Starlink whether or
      // not this machine can reach it — so it answers the two cases the LAN read
      // cannot: away from home, and a router the local network cannot see.
      if (route === "/cloud/router-clients") {
        if (!readRouterClients)
          return { status: 503, body: { error: "router_clients_unavailable" } };
        const clients = await withRouterGateway(readRouterClients);
        return { status: 200, body: { clients } };
      }
      // GET reads the config the writes on this route change. Names, mesh nodes,
      // and SSIDs all live here, so a roster read from the account has somewhere
      // to get them from.
      if (route === "/cloud/router-config") {
        if (!readRouterConfig) return { status: 503, body: { error: "router_config_unavailable" } };
        const wifiConfig = await withRouterGateway(readRouterConfig);
        return { status: 200, body: { wifiConfig } };
      }
      return { status: 404, body: { error: "unknown_cloud_route", route } };
    } catch (error) {
      // A dead session is a reconnect prompt (428), not a network fault (502).
      if (error instanceof SessionExpiredError) return NOT_CONNECTED;
      if (error instanceof ControllerUnknownError) return NO_CONTROLLER;
      return { status: 502, body: { error: "upstream_failed", message: (error as Error).message } };
    }
  }

  /** Validate a candidate session before persisting it, so an expired or bad
   *  cookie is never written to disk or allowed to clobber a valid one. */
  async function connect(cookie: string): Promise<CloudResult> {
    const trimmed = (cookie ?? "").trim();
    if (!SSO_COOKIE_RE.test(trimmed)) {
      return {
        status: 400,
        body: {
          error: "bad_cookie",
          message: "That doesn't look like a Starlink session — it must include Starlink.Com.Sso.",
        },
      };
    }
    const epoch = ++sessionEpoch;
    forgetSession();
    try {
      const verify = async (): Promise<string> => {
        const authResponse = await doFetch(AUTH_URL, { headers: { cookie: trimmed } });
        if (isAuthRefusalStatus(authResponse.status)) throw new SessionExpiredError();
        const merged = mergeSetCookies(trimmed, setCookiesOf(authResponse));
        await resolveIds(merged, undefined, epoch);
        return merged;
      };
      let verified: string;
      try {
        verified = await verify();
      } catch (error) {
        if (!(error instanceof SessionExpiredError) || epoch !== sessionEpoch) throw error;
        if (retryDelayMs > 0) await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
        verified = await verify();
      }
      if (epoch !== sessionEpoch) throw new SessionExpiredError();
      try {
        writeCookie(verified);
      } catch (error) {
        return {
          status: 500,
          body: { error: "cookie_store_failed", message: (error as Error).message },
        };
      }
      cachedCookie = verified;
      cachedAt = Date.now();
      return { status: 200, body: { ok: true } };
    } catch (error) {
      if (error instanceof SessionExpiredError) {
        return {
          status: 428,
          body: {
            error: "not_connected",
            message: "That session didn't authenticate — sign in at starlink.com again.",
          },
        };
      }
      return { status: 502, body: { error: "upstream_failed", message: (error as Error).message } };
    }
  }

  function disconnect(): CloudResult {
    sessionEpoch += 1;
    clearCookie();
    forgetEverythingLearned();
    return { status: 200, body: { ok: true } };
  }

  async function sendClientUpdateOnce(update: RouterClientUpdate): Promise<void> {
    await withRouterGateway(async (targetId, callGateway) => {
      const requestBytes = await prepareDeviceUpdate!(update, targetId, callGateway);
      try {
        await callGateway(requestBytes);
      } catch (error) {
        if (error instanceof GrpcWebError && error.grpcStatus === 16)
          throw new SessionExpiredError();
        throw error;
      }
    });
  }

  async function applyClientUpdate(update: RouterClientUpdate): Promise<CloudResult> {
    if (!readCookie()) return NOT_CONNECTED;
    try {
      // This callback reads the full client-config list. Keep preparation and
      // the corresponding write in one serialized critical section so a later
      // mutation cannot be built from a snapshot predating an earlier write.
      if (!prepareDeviceUpdate)
        return { status: 503, body: { error: "device_update_unavailable" } };
      try {
        await sendClientUpdateOnce(update);
      } catch (error) {
        if (!(error instanceof GrpcWebError && error.grpcStatus === 5)) throw error;
        forgetEverythingLearned();
        await sendClientUpdateOnce(update);
      }
      return { status: 200, body: { ok: true } };
    } catch (error) {
      if (error instanceof SessionExpiredError) return NOT_CONNECTED;
      if (error instanceof ControllerUnknownError) return NO_CONTROLLER;
      if (error instanceof DOMException && error.name === "TimeoutError") {
        return {
          status: 504,
          body: {
            error: "device_call_timeout",
            message: "Starlink did not answer the device update in time. Try again.",
          },
        };
      }
      return {
        status: 502,
        body: { error: "device_call_failed", message: (error as Error).message },
      };
    }
  }

  /** The renderer names a device and a change, never protobuf. Anything outside
   *  these shapes is refused before the router is read. */
  function validUpdate(update: RouterClientUpdate): boolean {
    if (update?.kind === "pause")
      return (
        Number.isInteger(update.clientId) &&
        update.clientId >= 0 &&
        update.clientId <= 0xffff_ffff &&
        typeof update.paused === "boolean"
      );
    if (update?.kind === "rename")
      return (
        Number.isInteger(update.clientId) &&
        update.clientId >= 0 &&
        update.clientId <= 0xffff_ffff &&
        typeof update.givenName === "string" &&
        update.givenName.trim().length > 0 &&
        update.givenName.length <= 64
      );
    return false;
  }

  /** Every update rewrites the router's whole client list, so two in flight would
   *  each be built from a snapshot predating the other. One queue for all of them. */
  function updateClient(update: RouterClientUpdate): Promise<CloudResult> {
    if (!validUpdate(update))
      return Promise.resolve({ status: 400, body: { error: "bad_request" } });

    const mutation = deviceMutationTail.then(() => applyClientUpdate(update));
    // A rejected mutation must not poison the queue for every later device.
    deviceMutationTail = mutation.then(
      () => undefined,
      () => undefined,
    );
    return mutation;
  }

  async function applyDishConfigUpdate(changes: DishConfigJson): Promise<CloudResult> {
    if (!readCookie()) return NOT_CONNECTED;
    try {
      if (!prepareDishConfigUpdate)
        return { status: 503, body: { error: "dish_config_update_unavailable" } };
      const requestBytes = await prepareDishConfigUpdate(changes);
      const abortSignal = AbortSignal.timeout(deviceCallTimeoutMs);
      await withFreshCookie(async (cookie) => {
        try {
          await grpcWebUnaryCall(DEVICE_HANDLE, requestBytes, abortSignal, {
            fetch: doFetch,
            headers: { cookie },
          });
        } catch (error) {
          if (error instanceof GrpcWebError && error.grpcStatus === 16)
            throw new SessionExpiredError();
          throw error;
        }
      }, abortSignal);
      return { status: 200, body: { ok: true } };
    } catch (error) {
      if (error instanceof SessionExpiredError) return NOT_CONNECTED;
      if (error instanceof DOMException && error.name === "TimeoutError") {
        return {
          status: 504,
          body: {
            error: "device_call_timeout",
            message: "Starlink did not answer the config change in time. Try again.",
          },
        };
      }
      return {
        status: 502,
        body: { error: "device_call_failed", message: (error as Error).message },
      };
    }
  }

  // The four windows the app itself offers for swupdate_reboot_hour (see
  // updateWindowFor in the settings UI) — the field is a uint32, but only these
  // values are ones a renderer should ever be allowed to send.
  const SWUPDATE_REBOOT_HOURS = [3, 9, 15, 21];

  /** The renderer names dish config fields and their new values, never protobuf.
   *  Anything outside these shapes is refused before the dish is read. */
  function validDishConfig(changes: DishConfigJson): boolean {
    if (changes === null || typeof changes !== "object") return false;
    const entries = Object.entries(changes).filter(([, value]) => value !== undefined);
    if (entries.length === 0) return false;
    return entries.every(([field, value]) => {
      switch (field) {
        case "snowMeltMode":
          return value === "AUTO" || value === "ALWAYS_ON" || value === "ALWAYS_OFF";
        case "locationRequestMode":
          return value === "NONE" || value === "LOCAL";
        case "levelDishMode":
          return value === "TILT_LIKE_NORMAL" || value === "FORCE_LEVEL";
        case "powerSaveStartMinutes":
          return Number.isInteger(value) && (value as number) >= 0 && (value as number) < 1_440;
        case "powerSaveDurationMinutes":
          return Number.isInteger(value) && (value as number) > 0 && (value as number) <= 1_440;
        case "powerSaveMode":
        case "swupdateThreeDayDeferralEnabled":
          return typeof value === "boolean";
        case "swupdateRebootHour":
          return SWUPDATE_REBOOT_HOURS.includes(value as number);
        default:
          return false;
      }
    });
  }

  function updateDishConfig(changes: DishConfigJson): Promise<CloudResult> {
    if (!validDishConfig(changes))
      return Promise.resolve({ status: 400, body: { error: "bad_request" } });
    return applyDishConfigUpdate(changes);
  }

  /**
   * A device the gateway says it cannot reach, tried once more from nothing.
   *
   * Resending the same bytes cannot help: the target id is already encoded in
   * them, and a target learned during a flip can name a mesh node that is never
   * connected. Only dropping what we learned and building the request again can
   * change the answer, which is why reloading the app worked and retrying by
   * hand did not.
   */
  async function applyRouterConfigUpdate(update: RouterConfigUpdate): Promise<CloudResult> {
    const first = await sendRouterConfigUpdate(update);
    const body = first.body as { deviceUnreachable?: boolean } | undefined;
    if (!body?.deviceUnreachable || !retriesWhenMissing(update)) return first;
    forgetEverythingLearned();
    await new Promise((resolve) => setTimeout(resolve, deviceRetryDelayMs));
    return sendRouterConfigUpdate(update);
  }

  async function sendRouterConfigUpdate(update: RouterConfigUpdate): Promise<CloudResult> {
    if (!readCookie()) return NOT_CONNECTED;
    try {
      if (!prepareRouterConfigUpdate)
        return { status: 503, body: { error: "router_config_update_unavailable" } };
      // The calls that prepare a write must not spend the window the write needs.
      const preambleSignal = AbortSignal.timeout(deviceCallTimeoutMs);
      await withFreshCookie(async (cookie) => {
        const targetId = await resolveControllerId(cookie, preambleSignal, false);
        const gatewayOn = (abortSignal: AbortSignal) => (requestBytes: Uint8Array) =>
          grpcWebUnaryCall(DEVICE_HANDLE, requestBytes, abortSignal, {
            fetch: doFetch,
            headers: { cookie },
          });
        const requestBytes = await prepareRouterConfigUpdate(
          update,
          targetId,
          gatewayOn(preambleSignal),
        );
        try {
          await gatewayOn(AbortSignal.timeout(deviceCallTimeoutMs))(requestBytes);
        } catch (failure) {
          if (failure instanceof GrpcWebError && failure.grpcStatus === 16)
            throw new SessionExpiredError();
          throw new DispatchFailure(failure);
        }
      }, preambleSignal);
      return { status: 200, body: { ok: true } };
    } catch (thrown) {
      const dispatched = thrown instanceof DispatchFailure;
      const error = dispatched ? thrown.reason : thrown;
      if (error instanceof SessionExpiredError) return NOT_CONNECTED;
      if (error instanceof ControllerUnknownError) return NO_CONTROLLER;
      // A networks change and a bypass switch both reconfigure the LAN carrying
      // them, so a write that takes effect kills its own reply. How that surfaces
      // is the host's business: a deadline where the request is left hanging, a
      // dead socket where it is not — a service worker's fetch rejects the moment
      // the network goes. Neither is the far end refusing, and only the far end
      // can refuse.
      const seversItsOwnReply =
        update.kind === "networks" || update.kind === "bypass" || update.kind === "factoryReset";
      if (
        seversItsOwnReply &&
        dispatched &&
        !(error instanceof GrpcWebError) &&
        !isPreConnectFailure(error)
      ) {
        return { status: 200, body: { ok: true, applied: true } };
      }
      if (error instanceof DOMException && error.name === "TimeoutError") {
        // A write that was never dispatched cannot be the router not answering.
        return {
          status: 504,
          body: dispatched
            ? {
                error: "device_call_timeout",
                message: "Starlink did not answer the router change in time. Try again.",
              }
            : {
                error: "prepare_call_timeout",
                message:
                  "Starlink didn't answer in time while preparing the change, so nothing was sent. Try again.",
              },
        };
      }
      return {
        status: 502,
        body: {
          error: "device_call_failed",
          message: (error as Error).message,
          // A refusal raised while preparing the write, worded by the surface
          // that shows it rather than here.
          ...(error instanceof LocalizedError ? { key: error.key, vars: error.vars } : {}),
          // The gateway had no session to the router. Nothing was applied and
          // nothing is wrong with the request, so asking again later is the only
          // thing that can succeed.
          ...(error instanceof GrpcWebError && error.grpcStatus === 5
            ? { deviceUnreachable: true }
            : {}),
        },
      };
    }
  }

  /** The renderer names a field and its new value, never protobuf. Anything
   *  outside these shapes is refused before the account is touched. */
  function validRouterConfig(update: RouterConfigUpdate): boolean {
    if (update?.kind === "networks") return networksUpdateRefusal(update) === null;
    if (update?.kind === "bypass") return typeof update.enabled === "boolean";
    if (update?.kind === "meshName") {
      if (typeof update.deviceId !== "string" || !update.deviceId.startsWith("Router-"))
        return false;
      if (typeof update.displayName !== "string") return false;
      return meshNameRefusal(update.displayName) === null;
    }
    if (update?.kind === "factoryReset") return true;
    if (update?.kind !== "customDns") return false;
    if (!Array.isArray(update.nameservers)) return false;
    if (!update.nameservers.every((server) => typeof server === "string")) return false;
    return normalizeNameservers(update.nameservers) !== null;
  }

  function updateRouterConfig(update: RouterConfigUpdate): Promise<CloudResult> {
    if (!validRouterConfig(update))
      return Promise.resolve({ status: 400, body: { error: "bad_request" } });
    return applyRouterConfigUpdate(update);
  }

  return { handle, connect, disconnect, updateClient, updateDishConfig, updateRouterConfig };
}
