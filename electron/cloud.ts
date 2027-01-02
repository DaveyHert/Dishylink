// Binds the host-agnostic cloud client to Electron and serves /cloud/* over the
// app:// protocol. The session cookie is held in the per-user data directory,
// encrypted with the OS keychain (safeStorage) rather than dev's plaintext file.
// The request logic — token refresh, the starlink.com calls — is the shared
// createCloudHandler; Node's global fetch honours the manually set Cookie header,
// exactly as the dev proxy relies on.

import { app, safeStorage, BrowserWindow, session } from "electron";
import {
  existsSync,
  readFileSync,
  writeFileSync,
  chmodSync,
  rmSync,
  appendFileSync,
  mkdirSync,
  statSync,
} from "node:fs";
import { join } from "node:path";
import { createCloudHandler } from "../cloud/starlinkCloudHandler";
import { forgetAllHosts, resilientFetch } from "../cloud/resilientFetch";
import { t } from "./i18n";
import { DishClient, ROUTER_LAN_HANDLE_URL } from "../core/dishClient";
import { dishHandleUrlFrom } from "../core/dishEndpoint";
import type { DishConfigJson } from "../core/dishClient";
import { prepareDishConfigUpdate } from "../core/dishConfigUpdate";
import {
  buildRouterConfigRequest,
  readRouterConfigContext,
  readRouterWifiConfig,
  type RouterConfigUpdate,
} from "../core/routerConfigUpdate";
import { prepareRouterClientUpdate, readRouterClients } from "../core/routerClientUpdate";
import type { RouterClientUpdate } from "../core/routerClientUpdate";
import { hostIdentity } from "./selfDevice";
import { preferences } from "./preferences";

const LOGIN_URL = "https://www.starlink.com/account";
// Non-persistent partition (no `persist:` prefix): nothing from the login
// browser session (cookies, cache, IndexedDB) is written to disk.
const LOGIN_PARTITION = "starlink-login";

const COOKIE_ENC_PREFIX = Buffer.from("ENC1:");
const COOKIE_RAW_PREFIX = Buffer.from("RAW1:");

/** Hosts the interactive Starlink sign-in window is permitted to navigate to. */
function isAllowedLoginUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host === "starlink.com" ||
      host.endsWith(".starlink.com") ||
      host === "challenges.cloudflare.com" ||
      host.endsWith(".auth0.com")
    );
  } catch {
    return false;
  }
}

let handler: ReturnType<typeof createCloudHandler> | null = null;
let cookieFile = "";
/** Set when the session file is shared with another process, which writes it as
 *  plain text. safeStorage is keyed to this app, so an encrypted one is private
 *  to it and nothing else on the machine could read the session out of it. */
let sharedCookieFile = false;
let activeSignIn: Promise<{ ok: boolean; message?: string }> | null = null;
let activeLoginWindow: BrowserWindow | null = null;

/** null, never "", so every reader agrees on what "no session" looks like. */
function readCookie(): string | null {
  try {
    if (!existsSync(cookieFile)) return null;
    const stored = readFileSync(cookieFile);
    if (stored.subarray(0, COOKIE_ENC_PREFIX.length).equals(COOKIE_ENC_PREFIX)) {
      if (!safeStorage.isEncryptionAvailable()) return null;
      const decrypted = safeStorage.decryptString(stored.subarray(COOKIE_ENC_PREFIX.length));
      return decrypted.trim() || null;
    }
    if (stored.subarray(0, COOKIE_RAW_PREFIX.length).equals(COOKIE_RAW_PREFIX)) {
      return stored.subarray(COOKIE_RAW_PREFIX.length).toString("utf8").trim() || null;
    }
    // Legacy unprefixed file: decrypt when safeStorage is available; if
    // safeStorage is unavailable, only accept valid plaintext cookie text so
    // binary ciphertext is never sent in a Cookie header.
    const cookie =
      !sharedCookieFile && safeStorage.isEncryptionAvailable()
        ? safeStorage.decryptString(stored)
        : stored.toString("utf8");
    const trimmed = cookie.trim();
    const hasControl = [...trimmed].some((ch) => {
      const code = ch.charCodeAt(0);
      return code < 0x20 || code === 0x7f;
    });
    if (!trimmed || !/Starlink\.Com\.Sso=/.test(trimmed) || hasControl) {
      return null;
    }
    return trimmed;
  } catch {
    return null;
  }
}

function writeCookie(cookie: string): void {
  const data =
    !sharedCookieFile && safeStorage.isEncryptionAvailable()
      ? Buffer.concat([COOKIE_ENC_PREFIX, safeStorage.encryptString(cookie)])
      : Buffer.concat([COOKIE_RAW_PREFIX, Buffer.from(cookie, "utf8")]);
  writeFileSync(cookieFile, data, { mode: 0o600 });
  if (process.platform !== "win32") {
    try {
      chmodSync(cookieFile, 0o600);
    } catch {
      // ignore chmod failures on unsupported filesystems
    }
  }
}

function clearCookie(): void {
  try {
    rmSync(cookieFile);
  } catch {
    // already gone
  }
}

/** Roughly a day of calls at this app's rate, and small enough to paste. */
const TIMING_LOG_MAX_BYTES = 256 * 1024;

/** One line per cloud call into logs/cloud-timing.log. A write that fails here
 *  reports a deadline with no record of which call spent it, and the phase is
 *  the whole diagnosis. */
const timedFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = String(input instanceof Request ? input.url : input);
  const name = url.includes("auth-rp")
    ? "auth"
    : url.includes("service-lines")
      ? "service-lines"
      : url.includes("telemetry")
        ? "telemetry"
        : url.includes("Handle")
          ? "gateway"
          : // Path only: a query string carries the session, and an account or
            // service-line number in the path is the customer's, not a route name.
            new URL(url).pathname.replace(/\/(ACC|AST|SL)-[\w-]+/gi, "/…");
  const started = Date.now();
  const note = (outcome: string) => {
    try {
      const directory = app.getPath("logs");
      mkdirSync(directory, { recursive: true });
      const file = join(directory, "cloud-timing.log");
      // Truncated rather than rotated: this is a rolling window for diagnosing
      // the call in front of you, not a record worth keeping.
      if ((statSync(file, { throwIfNoEntry: false })?.size ?? 0) > TIMING_LOG_MAX_BYTES)
        rmSync(file);
      appendFileSync(
        file,
        `[${new Date().toISOString()}] ${name} ${Date.now() - started}ms ${outcome}\n`,
        { mode: 0o600 },
      );
    } catch {
      // Nowhere to write it is not worth failing the request over.
    }
  };
  try {
    const response = await resilientFetch(input, init);
    note(`HTTP ${response.status}`);
    return response;
  } catch (error) {
    const held = error as { name?: string; code?: string; cause?: { code?: string } };
    note(`FAILED ${held.cause?.code ?? held.code ?? held.name ?? "unknown"}`);
    throw error;
  }
}) as typeof fetch;

/** Create the cloud client once, after the app is ready (the data path needs it). */
export function startCloud(rendererRoot: string, sessionFile?: string): void {
  cookieFile = sessionFile ?? join(app.getPath("userData"), "starlink-session.bin");
  sharedCookieFile = sessionFile !== undefined;
  const protosetPath = app.isPackaged
    ? join(rendererRoot, "dish.protoset")
    : join(app.getAppPath(), "public/dish.protoset");
  let routerPromise: Promise<DishClient> | null = null;
  // Keyed by address: the setting can change while this runs, and a client
  // holds the URL it dials.
  let dishPromise: { address: string | null; client: Promise<DishClient> } | null = null;
  // Every router callback needs the same client, and the gateway ones need it
  // only as a codec — loading it dials nothing.
  const loadRouter = () =>
    (routerPromise ??= DishClient.load("router", {
      handleUrl: ROUTER_LAN_HANDLE_URL,
      protosetBytes: new Uint8Array(readFileSync(protosetPath)),
    }));
  const loadDish = () => {
    const address = preferences().dishAddress;
    if (dishPromise?.address !== address) {
      dishPromise = {
        address,
        client: DishClient.load("dish", {
          handleUrl: dishHandleUrlFrom(address),
          protosetBytes: new Uint8Array(readFileSync(protosetPath)),
        }),
      };
    }
    return dishPromise.client;
  };
  handler = createCloudHandler({
    fetch: timedFetch,
    forgetHosts: forgetAllHosts,
    readCookie,
    writeCookie,
    clearCookie,
    prepareDeviceUpdate: async (update, targetId, callGateway) =>
      prepareRouterClientUpdate(await loadRouter(), update, targetId, callGateway, hostIdentity()),
    prepareDishConfigUpdate: async (changes) => prepareDishConfigUpdate(await loadDish(), changes),
    // Encoding only — the client is never dialled here, so this works on a kit
    // whose router answers nothing on the LAN. A subnet change reads the current
    // networks through the caller's gateway, which has the same reach.
    prepareRouterConfigUpdate: async (update, targetId, callGateway) => {
      const client = await loadRouter();
      const context = await readRouterConfigContext(update, client, targetId, callGateway);
      return client.encodeRequest(buildRouterConfigRequest(targetId, update, context));
    },
    readRouterClients: async (targetId, callGateway) =>
      readRouterClients(await loadRouter(), targetId, callGateway),
    readRouterConfig: async (targetId, callGateway) =>
      readRouterWifiConfig(await loadRouter(), targetId, callGateway),
  });
}

/**
 * Pause or unpause a device from main, with no window involved.
 *
 * The recorder calls this when a device spends its data allowance, which happens
 * whether or not anyone is looking. It goes through the same queued, validated
 * path the renderer's own pause takes, so the two cannot build a client-config
 * write from stale snapshots of each other.
 */
/** Whether an account session exists for that write to go out on. */
export function accountSignedIn(): boolean {
  return handler !== null && readCookie() !== null;
}

export async function pauseDevice(clientId: number, paused: boolean): Promise<void> {
  if (!handler) throw new Error("Cloud not started");
  const { status, body } = await handler.updateClient({ kind: "pause", clientId, paused });
  if (status === 200) return;
  const message = (body as { message?: string })?.message ?? `HTTP ${status}`;
  throw new Error(status === 428 ? "No Starlink account connected" : message);
}

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

/** Serve one /cloud request: session connect/disconnect, or a data route. */
export async function handleCloudRequest(request: Request): Promise<Response> {
  if (!handler) return json(503, { error: "cloud not started" });
  const route = new URL(request.url).pathname;

  if (route === "/cloud/session") {
    if (request.method === "DELETE") {
      const { status, body } = handler.disconnect();
      // Wipe the login partition's in-memory session data, so reconnecting
      // starts from a clean sign-in instead of reusing an old login.
      await session.fromPartition(LOGIN_PARTITION).clearStorageData();
      return json(status, body);
    }
    if (request.method === "POST") {
      const { cookie } = (await request.json().catch(() => ({}))) as { cookie?: string };
      const { status, body } = await handler.connect(cookie ?? "");
      return json(status, body);
    }
    return json(405, { error: "method_not_allowed" });
  }

  if (route === "/cloud/device" && request.method === "POST") {
    const update = (await request.json().catch(() => ({}))) as RouterClientUpdate;
    const { status, body } = await handler.updateClient(update);
    return json(status, body);
  }

  if (route === "/cloud/dish-config" && request.method === "POST") {
    const changes = (await request.json().catch(() => ({}))) as DishConfigJson;
    const { status, body } = await handler.updateDishConfig(changes);
    return json(status, body);
  }

  if (route === "/cloud/router-config" && request.method === "POST") {
    const update = (await request.json().catch(() => ({}))) as RouterConfigUpdate;
    const { status, body } = await handler.updateRouterConfig(update);
    return json(status, body);
  }

  const { status, body } = await handler.handle(route);
  return json(status, body);
}

/** Verify whatever session the login partition holds right now, connecting the
 *  account if it is good. null means there is no session there to try. */
async function verifyPartitionSession(): Promise<{ status: number; message?: string } | null> {
  const all = await session.fromPartition(LOGIN_PARTITION).cookies.get({ domain: "starlink.com" });
  const cookie = all.map((c) => `${c.name}=${c.value}`).join("; ");
  // Only a completed login carries the Sso cookie; earlier loads have none.
  if (!/Starlink\.Com\.Sso=/.test(cookie)) return null;
  const { status, body } = await handler!.connect(cookie);
  return { status, message: (body as { message?: string }).message };
}

/**
 * Connect the account from a real Starlink login, with no copy-paste. Opens a
 * non-persistent sign-in window restricted to Starlink auth hosts and adopts
 * the session the moment it verifies. Concurrent callers share the open window.
 */
export async function signIn(parent?: BrowserWindow): Promise<{ ok: boolean; message?: string }> {
  if (!handler) return { ok: false, message: "errors.cloudNotStarted" };
  if (activeSignIn) {
    if (activeLoginWindow && !activeLoginWindow.isDestroyed()) activeLoginWindow.focus();
    return activeSignIn;
  }
  activeSignIn = (async () => {
    const loginSession = session.fromPartition(LOGIN_PARTITION);
    await loginSession.clearStorageData();
    return openLoginWindow(parent);
  })().finally(() => {
    activeSignIn = null;
    activeLoginWindow = null;
  });
  return activeSignIn;
}

function openLoginWindow(parent?: BrowserWindow): Promise<{ ok: boolean; message?: string }> {
  return new Promise((resolve) => {
    const win = new BrowserWindow({
      width: 1124,
      height: 800,
      parent,
      modal: Boolean(parent),
      title: t("desktop.signInTitle"),
      autoHideMenuBar: true,
      webPreferences: {
        partition: LOGIN_PARTITION,
        contextIsolation: true,
        sandbox: true,
        nodeIntegration: false,
      },
    });
    activeLoginWindow = win;

    // Restrict the login window to HTTPS Starlink authentication origins only.
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.webContents.on("will-navigate", (event, targetUrl) => {
      if (!isAllowedLoginUrl(targetUrl)) event.preventDefault();
    });
    win.webContents.on("will-redirect", (event, targetUrl) => {
      if (!isAllowedLoginUrl(targetUrl)) event.preventDefault();
    });

    // macOS draws a modal child window as a sheet: attached to the parent, and
    // with no title bar of its own, so it carries no close button — `isClosable()`
    // still answers true, but there is nothing on screen to click. Escape is the
    // platform's own cancel gesture for a sheet, and intercepting the key before
    // the page sees it keeps starlink.com from swallowing it. Closing here lands
    // on the `closed` handler below, which resolves the cancelled result.
    win.webContents.on("before-input-event", (_event, input) => {
      if (input.type === "keyDown" && input.key === "Escape") win.close();
    });

    const loginSession = session.fromPartition(LOGIN_PARTITION);
    const cookies = loginSession.cookies;
    let settled = false;
    let adopting = false;

    const finish = (result: { ok: boolean; message?: string }) => {
      if (settled) return;
      settled = true;
      cookies.removeListener("changed", onCookieChanged);
      // Resolve BEFORE destroying the window so `closed` never races ahead with
      // "Sign-in was cancelled."
      resolve(result);
      void loginSession.clearStorageData().catch(() => {});
      if (!win.isDestroyed()) win.destroy();
    };

    async function tryAdopt(): Promise<void> {
      if (settled || adopting || win.isDestroyed()) return;
      adopting = true;
      try {
        // The session is minted over a series of redirects, and the durable Sso
        // cookie can land a beat before the short-lived token that authorizes it.
        // So re-read the jar on every attempt: replaying one snapshot can only
        // reproduce that snapshot's own failure, which is what made a cold login
        // report "didn't authenticate" while the very next one succeeded.
        let rejected: { status: number; message?: string } | null = null;
        for (let attempt = 0; attempt < 4; attempt++) {
          if (settled || win.isDestroyed()) return;
          if (attempt > 0) await new Promise((wait) => setTimeout(wait, 700));
          if (settled || win.isDestroyed()) return;
          const result = await verifyPartitionSession();
          if (settled || win.isDestroyed()) return;
          if (!result) continue;
          if (result.status === 200) {
            finish({ ok: true });
            return;
          }
          rejected = result;
        }
        // Every read of a real session was refused, so the session is the problem:
        // close and say so, rather than leaving the user parked on their signed-in
        // account with nothing indicating the app didn't take it. An upstream fault
        // (502) is not that verdict — leave the window up so a later load retries.
        if (rejected && rejected.status !== 502) {
          finish({ ok: false, message: rejected.message });
        }
      } finally {
        adopting = false;
      }
    }

    // The durable cookie being written IS the completed login — it happens during
    // the redirect right after the code is verified, well before the account page
    // has rendered. Waiting on did-finish-load instead meant sitting on Starlink's
    // dashboard for seconds with the session already in hand.
    const onCookieChanged = (
      _event: unknown,
      cookie: { name: string; domain?: string },
      _cause: unknown,
      removed: boolean,
    ) => {
      if (removed || cookie.name !== "Starlink.Com.Sso") return;
      if (!/(^|\.)starlink\.com$/.test(cookie.domain ?? "")) return;
      void tryAdopt();
    };
    cookies.on("changed", onCookieChanged);

    // Kept as the backstop: a jar that already holds the session fires no change
    // event, so on that path a finished load is the only thing left to react to.
    win.webContents.on("did-finish-load", () => void tryAdopt());
    win.on("closed", () => {
      // The listener lives on the partition's session, not the window, so it would
      // outlive this sign-in and stack up across the next ones.
      cookies.removeListener("changed", onCookieChanged);
      // A close we initiated has already resolved with its own verdict, so this only
      // ever speaks for the user closing the window themselves.
      if (!settled) {
        settled = true;
        void loginSession.clearStorageData().catch(() => {});
        resolve({ ok: false, message: "Sign-in was cancelled." });
      }
    });
    void win.loadURL(LOGIN_URL).catch(() => {
      // Load aborted by redirect/navigation or user closing the window.
    });
  });
}
