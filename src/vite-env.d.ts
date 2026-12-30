/// <reference types="vite/client" />

// Injected by vite.config.ts / wxt.config.ts's `define`, from package.json's
// "version" — the one field a release actually keys off.
declare const __APP_VERSION__: string;

interface RouterAddress {
  router: string | null;
  routerDefault: string;
}

interface DishAddress {
  dish: string | null;
  dishDefault: string;
}

// Exposed by the Electron preload bridge; absent in the browser and extension.
interface Window {
  dishlink?: {
    versions: { electron: string; chrome: string };
    // The host OS ("darwin" | "win32" | "linux" | …), so a control can name the
    // right surface (menu bar vs taskbar) without sniffing the user agent.
    platform: string;
    // The renderer has no shell access, so opening links crosses to main.
    openExternal: (url: string) => void;
    // Reveals the history file that cannot be saved, in Finder or Explorer. Main
    // knows which it is, so the window names no path.
    showUnsavedFile?: () => void;
    // Tells main which interface language this window uses, so its tray menu
    // and notifications match.
    setLocale?: (locale: string) => void;
    signIn: () => Promise<{ ok: boolean; message?: string }>;
    cloud: (request: {
      path: string;
      method?: string;
      body?: unknown;
    }) => Promise<{ status: number; body: unknown }>;
    selfIdentity: () => Promise<{
      ipAddresses: string[];
      macAddresses: string[];
      clientId?: number;
    }>;
    rememberSelfDevice?: (clientId: number) => Promise<void>;
    recorderInProcess: () => Promise<boolean>;
    // Where the host dials the router, with the default it falls back to. Absent
    // on hosts that reach it some other way, which is what keeps the setting from
    // rendering there.
    routerAddress?: () => Promise<RouterAddress>;
    setRouterAddress?: (address: string | null) => Promise<RouterAddress | null>;
    dishAddress?: () => Promise<DishAddress>;
    setDishAddress?: (address: string | null) => Promise<DishAddress | null>;
    // The throughput-readout controls — macOS menu bar or Windows taskbar —
    // exposed by the preload only on those platforms, so they are optional, and
    // the settings toggle renders only where `setMenuBarThroughput` is present.
    menuBarThroughput?: () => Promise<boolean>;
    setMenuBarThroughput?: (on: boolean) => Promise<boolean>;
    onMenuBarThroughput?: (listener: (on: boolean) => void) => () => void;
    reportThroughput?: (downBps: number, upBps: number) => void;
    // Drop the macOS tray icon so only the readout shows. macOS only, so optional.
    hideTrayIcon?: () => Promise<boolean>;
    setHideTrayIcon?: (hidden: boolean) => Promise<boolean>;
    onHideTrayIcon?: (listener: (hidden: boolean) => void) => () => void;
    // macOS menu-bar icon style. macOS only, so optional.
    trayIconStyle?: () => Promise<"template" | "outline" | "original">;
    setTrayIconStyle?: (
      style: "template" | "outline" | "original",
    ) => Promise<"template" | "outline" | "original">;
    onTrayIconStyle?: (
      listener: (style: "template" | "outline" | "original") => void,
    ) => () => void;
    // Keep the app out of the macOS Dock. macOS only, so optional.
    hideDockIcon?: () => Promise<boolean>;
    setHideDockIcon?: (hidden: boolean) => Promise<boolean>;
    onHideDockIcon?: (listener: (hidden: boolean) => void) => () => void;
    // Whether a GitHub release newer than this build has been published.
    updateState: () => Promise<{ available: boolean; version: string | null }>;
    onUpdateState: (
      listener: (state: { available: boolean; version: string | null }) => void,
    ) => () => void;
  };
}
