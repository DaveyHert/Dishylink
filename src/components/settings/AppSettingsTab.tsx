// App-level display choices — the ones that are about Dishylink itself, not the
// dish or the router. Kept in their own tab so the two device tabs stay a mirror
// of the official app and app preferences don't masquerade as dish config.
//
// The toolbar choice is universal (web, extension, desktop); the throughput
// readout is a desktop feature — the macOS menu bar or the Windows taskbar — so
// that row appears only where the desktop host actually exposes it. Presence of
// the method is the whole gate; the host's `platform` only words the copy.

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SettingRow, selectContentClass, selectItemClass, triggerClass } from "./settingsChrome";
import {
  readToolbarStyle,
  setToolbarStyle,
  subscribeToToolbarStyle,
  type ToolbarStyle,
} from "../../lib/toolbarStyle";
import {
  readLocale,
  setLocale,
  subscribeToLocale,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from "../../lib/locale";
import { selfDeviceHost } from "../../lib/selfDeviceHost";
import {
  readTimeFormat,
  setTimeFormat,
  subscribeToTimeFormat,
  TIME_FORMATS,
  type TimeFormat,
} from "../../lib/timeFormat";
import type { TranslationKey } from "@core/i18n/resources";
import { badgeModeHost, DEFAULT_BADGE_MODE, type BadgeMode } from "../../lib/badgeMode";
import { displayName, isClientDevice } from "../network/networkFormat";
import type { WifiClientJson } from "@core/dishClient";

/** The desktop host's throughput-readout bridge, exposed only in the macOS and
 *  Windows desktop apps (the preload gates it on those platforms). Null everywhere
 *  else — a browser tab, the extension, Linux — which is what keeps the row from
 *  rendering there. A dev run shows it too: the toggle and the window-open readout
 *  work, and only the window-closed feed is dark, since the recorder that drives it
 *  runs solely in the packaged app. */
function menuBarHost() {
  const host = window.dishlink;
  return typeof host?.setMenuBarThroughput === "function" ? host : null;
}

/** Follows the menu-bar preference the main process owns: seeded once, then kept
 *  in step with the tray checkbox through the host's change feed. */
function useMenuBarThroughput(): [boolean, (on: boolean) => void] | null {
  const host = menuBarHost();
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!host) return;
    let active = true;
    void host.menuBarThroughput?.().then((value) => {
      if (active) setOn(value);
    });
    const unsubscribe = host.onMenuBarThroughput?.((value) => setOn(value));
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [host]);

  if (!host) return null;
  // Optimistic locally, then reconciled with what main reports back, so the switch
  // never lags the click by a round trip.
  const toggle = (next: boolean) => {
    setOn(next);
    void host.setMenuBarThroughput?.(next).then(setOn);
  };
  return [on, toggle];
}

/** The same seed-then-follow pattern as `useMenuBarThroughput`, for the macOS
 *  hide-tray-icon preference. Null off macOS, where the preload omits it. */
function useHideTrayIcon(): [boolean, (hidden: boolean) => void] | null {
  const host = window.dishlink;
  const bridged = typeof host?.setHideTrayIcon === "function" ? host : null;
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!bridged) return;
    let active = true;
    void bridged.hideTrayIcon?.().then((value) => {
      if (active) setHidden(value);
    });
    const unsubscribe = bridged.onHideTrayIcon?.((value) => setHidden(value));
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [bridged]);

  if (!bridged) return null;
  const toggle = (next: boolean) => {
    setHidden(next);
    void bridged.setHideTrayIcon?.(next).then(setHidden);
  };
  return [hidden, toggle];
}

type TrayIconStyle = "template" | "outline" | "original";

/** Seed-then-follow for the macOS menu-bar icon style. Null off macOS. */
function useTrayIconStyle(): [TrayIconStyle, (style: TrayIconStyle) => void] | null {
  const host = window.dishlink;
  const bridged = typeof host?.setTrayIconStyle === "function" ? host : null;
  const [style, setStyle] = useState<TrayIconStyle>("original");

  useEffect(() => {
    if (!bridged) return;
    let active = true;
    void bridged.trayIconStyle?.().then((value) => {
      if (active) setStyle(value);
    });
    const unsubscribe = bridged.onTrayIconStyle?.((value) => setStyle(value));
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [bridged]);

  if (!bridged) return null;
  const choose = (next: TrayIconStyle) => {
    setStyle(next);
    void bridged.setTrayIconStyle?.(next).then(setStyle);
  };
  return [style, choose];
}

/** Seed-then-follow for the macOS hide-dock-icon preference. Null off macOS. */
function useHideDockIcon(): [boolean, (hidden: boolean) => void] | null {
  const host = window.dishlink;
  const bridged = typeof host?.setHideDockIcon === "function" ? host : null;
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!bridged) return;
    let active = true;
    void bridged.hideDockIcon?.().then((value) => {
      if (active) setHidden(value);
    });
    const unsubscribe = bridged.onHideDockIcon?.((value) => setHidden(value));
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [bridged]);

  if (!bridged) return null;
  const toggle = (next: boolean) => {
    setHidden(next);
    void bridged.setHideDockIcon?.(next).then(setHidden);
  };
  return [hidden, toggle];
}

const NO_SELF_DEVICE = "none";

/** Language selector row: switches UI locale dynamically. */
function LanguageRow() {
  const { t } = useTranslation();
  const locale = useSyncExternalStore(subscribeToLocale, readLocale);

  return (
    <SettingRow
      title={t("settings.language")}
      caption={t("settings.languageDesc")}
      info={t("settings.languageInfo")}
    >
      <Select value={locale} onValueChange={(value) => setLocale(value as SupportedLocale)}>
        <SelectTrigger className={triggerClass} style={{ width: 138 }}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent className={selectContentClass}>
          {SUPPORTED_LOCALES.map((option) => (
            <SelectItem key={option.code} value={option.code} className={selectItemClass}>
              {option.nativeLabel}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </SettingRow>
  );
}

const TIME_FORMAT_LABEL = {
  auto: "settings.timeFormatAuto",
  "12h": "settings.timeFormat12h",
  "24h": "settings.timeFormat24h",
} as const satisfies Record<TimeFormat, TranslationKey>;

function TimeFormatRow() {
  const { t } = useTranslation();
  const format = useSyncExternalStore(subscribeToTimeFormat, readTimeFormat);

  return (
    <SettingRow
      title={t("settings.timeFormat")}
      caption={t("settings.timeFormatDesc")}
      info={t("settings.timeFormatInfo")}
    >
      <Select value={format} onValueChange={(value) => setTimeFormat(value as TimeFormat)}>
        <SelectTrigger className={triggerClass} style={{ width: 138 }}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent className={selectContentClass}>
          {TIME_FORMATS.map((option) => (
            <SelectItem key={option} value={option} className={selectItemClass}>
              {t(TIME_FORMAT_LABEL[option])}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </SettingRow>
  );
}

/** Names one roster entry as the device the dashboard runs on, for hosts that
 *  cannot work it out. Pausing is withheld from whatever is named here. */
function SelfDeviceRow({ clients }: { clients: WifiClientJson[] }) {
  const { t } = useTranslation();
  const host = selfDeviceHost();
  const [clientId, setClientId] = useState<number | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    if (!host) return;
    let active = true;
    void host.read().then((stored) => {
      if (active) setClientId(stored);
    });
    return () => {
      active = false;
    };
  }, [host]);

  const devices = useMemo(
    () => clients.filter((client) => isClientDevice(client) && client.clientId !== undefined),
    [clients],
  );

  if (!host) return null;

  const named = devices.find((device) => device.clientId === clientId);
  // An empty roster is the router not answering yet, not a choice gone bad.
  const missing = clientId !== null && devices.length > 0 && !named;

  // The worker reads what was stored, not what this row shows, so a write that
  // failed has to take the row back with it.
  const choose = async (value: string) => {
    const previous = clientId;
    const next = value === NO_SELF_DEVICE ? null : Number(value);
    setClientId(next);
    setSaveFailed(false);
    try {
      await host.write(next);
    } catch {
      setClientId(previous);
      setSaveFailed(true);
    }
  };

  return (
    <SettingRow
      title={t("settings.yourDevice")}
      info={t("settings.yourDeviceInfo")}
      infoSeverity='warn'
      caption={t("settings.yourDeviceDesc")}
      note={
        saveFailed
          ? t("settings.deviceSaveFailed")
          : clientId === null
            ? t("settings.deviceNotSelected")
            : missing
              ? t("settings.deviceMissing")
              : undefined
      }
    >
      <Select
        value={clientId === null ? NO_SELF_DEVICE : String(clientId)}
        onValueChange={(value) => void choose(value)}
      >
        <SelectTrigger className={triggerClass} style={{ maxWidth: 178 }}>
          <SelectValue>
            <span className='truncate'>
              {named
                ? displayName(named, t)
                : missing
                  ? t("common.notConnected")
                  : t("common.choose")}
            </span>
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={selectContentClass}>
          <SelectItem value={NO_SELF_DEVICE} className={selectItemClass}>
            {t("common.none")}
          </SelectItem>
          {devices.length === 0 && (
            <div className='px-2 py-1.5 text-xs text-muted-foreground'>
              {t("common.waitingForDevices")}
            </div>
          )}
          {devices.map((device) => (
            <SelectItem
              key={device.clientId}
              value={String(device.clientId)}
              className={selectItemClass}
            >
              <span className='flex flex-col items-start gap-px'>
                <span>{displayName(device, t)}</span>
                <span className='text-[10.5px] text-muted-foreground'>
                  {[device.macAddress, device.ipAddress].filter(Boolean).join(" · ")}
                </span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </SettingRow>
  );
}

/** What the extension's toolbar badge counts. Absent on every other host, which
 *  is what keeps the row out of the desktop app and a plain browser tab. */
function BadgeModeRow() {
  const { t } = useTranslation();
  const host = badgeModeHost();
  const [mode, setMode] = useState<BadgeMode>(DEFAULT_BADGE_MODE);

  useEffect(() => {
    if (!host) return;
    let active = true;
    void host.read().then((stored) => {
      if (active) setMode(stored);
    });
    return () => {
      active = false;
    };
  }, [host]);

  if (!host) return null;

  const choose = (value: string) => {
    const next = value as BadgeMode;
    setMode(next);
    void host.write(next);
  };

  return (
    <SettingRow
      title={t("settings.toolbarBadge")}
      info={t("settings.toolbarBadgeInfo")}
      caption={t("settings.toolbarBadgeDesc")}
    >
      <Select value={mode} onValueChange={choose}>
        <SelectTrigger className={triggerClass} style={{ width: 158 }}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent className={selectContentClass}>
          <SelectItem value='all' className={selectItemClass}>
            {t("settings.badgeAll")}
          </SelectItem>
          <SelectItem value='faults' className={selectItemClass}>
            {t("settings.badgeFaults")}
          </SelectItem>
          <SelectItem value='off' className={selectItemClass}>
            {t("settings.badgeOff")}
          </SelectItem>
        </SelectContent>
      </Select>
    </SettingRow>
  );
}

export function AppSettingsTab({ clients }: { clients: WifiClientJson[] }) {
  const { t } = useTranslation();
  const toolbarStyle = useSyncExternalStore(subscribeToToolbarStyle, readToolbarStyle);
  const menuBar = useMenuBarThroughput();
  const hideTrayIcon = useHideTrayIcon();
  const trayStyle = useTrayIconStyle();
  const hideDockIcon = useHideDockIcon();
  // The readout lives in the menu bar on macOS and the taskbar on Windows; name
  // whichever this host is. Only reached when the bridge is present, i.e. desktop.
  const surface =
    window.dishlink?.platform === "win32" ? t("settings.taskbar") : t("settings.menuBar");

  return (
    <>
      <LanguageRow />
      <TimeFormatRow />

      <SettingRow title={t("settings.appToolbar")} caption={t("settings.appToolbarDesc")}>
        <Select
          value={toolbarStyle}
          onValueChange={(value) => setToolbarStyle(value as ToolbarStyle)}
        >
          <SelectTrigger className={triggerClass} style={{ width: 118 }}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent className={selectContentClass}>
            <SelectItem value='dock' className={selectItemClass}>
              {t("settings.dock")}
            </SelectItem>
            <SelectItem value='rail' className={selectItemClass}>
              {t("settings.rail")}
            </SelectItem>
          </SelectContent>
        </Select>
      </SettingRow>

      <SelfDeviceRow clients={clients} />

      <BadgeModeRow />

      {menuBar && (
        <SettingRow
          title={t("settings.throughputIn", { surface })}
          caption={t("settings.throughputInDesc", { surface })}
        >
          <Switch checked={menuBar[0]} onCheckedChange={menuBar[1]} />
        </SettingRow>
      )}

      {menuBar?.[0] && hideTrayIcon && (
        <SettingRow
          title={t("settings.hideMenuBarIcon")}
          caption={t("settings.hideMenuBarIconDesc")}
        >
          <Switch checked={hideTrayIcon[0]} onCheckedChange={hideTrayIcon[1]} />
        </SettingRow>
      )}

      {trayStyle && !hideTrayIcon?.[0] && (
        <SettingRow title={t("settings.menuBarIcon")} caption={t("settings.menuBarIconDesc")}>
          <Select
            value={trayStyle[0]}
            onValueChange={(value) => trayStyle[1](value as TrayIconStyle)}
          >
            <SelectTrigger className={triggerClass} style={{ width: 118 }}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className={selectContentClass}>
              <SelectItem value='template' className={selectItemClass}>
                {t("settings.monochrome")}
              </SelectItem>
              <SelectItem value='outline' className={selectItemClass}>
                {t("settings.outline")}
              </SelectItem>
              <SelectItem value='original' className={selectItemClass}>
                {t("settings.appIcon")}
              </SelectItem>
            </SelectContent>
          </Select>
        </SettingRow>
      )}

      {hideDockIcon && (
        <SettingRow title={t("settings.hideDockIcon")} caption={t("settings.hideDockIconDesc")}>
          <Switch checked={hideDockIcon[0]} onCheckedChange={hideDockIcon[1]} />
        </SettingRow>
      )}
    </>
  );
}
