// Router information, WiFi networks and maintenance: the Router half of the
// settings panel.

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Callout } from "@/components/ui/callout";
import { Loading } from "@/components/ui/loading";
import { DishClient, type WifiNetworkConfigJson } from "@core/dishClient";
import type { RouterUnreachable } from "../../lib/routerDiagnosis";
import { Badge } from "@/components/ui/badge";
import { CollapsibleSection, DangerAction, SectionLabel, SettingRow } from "./settingsChrome";
import { RouterAddressRow } from "./RouterAddressRow";
import { ContentFilterSection } from "./ContentFilterSection";
import { CustomDnsSection } from "./CustomDnsSection";
import { NetworksSection } from "./NetworksSection";
import { ApplyingNetworkSettings } from "./ApplyingNetworkSettings";
import { BypassSection } from "./BypassSection";
import type { CloudAccount } from "../../lib/starlinkCloud";
import {
  networkChangeVisible,
  routerAddressForSubnet,
  type NetworkChange,
} from "@core/routerNetworks";
import { routerAddressHost } from "../../lib/routerAddressHost";
import { applyRouterConfigUpdate } from "../../lib/routerConfigUpdate";
import { useCloudAccount } from "../../hooks/useCloudAccount";
import { useRouterAddressState } from "../../hooks/useRouterAddress";
import { routerPresence } from "@core/routerPresence";
import type { DishStatusJson } from "@core/dishClient";

/** The controller's bypass state, or null when the account has not said. A mesh
 *  node reports as a router too and is never the bypassed one, so the controller
 *  is picked the way the cloud handler picks its write target: zero hops. */
function controllerBypassed(account: CloudAccount | null): boolean | null {
  for (const device of Object.values(account?.deviceTelemetry ?? {})) {
    if (device.kind === "router" && device.hops === 0) return device.isBypassed ?? null;
  }
  return null;
}

/** How long to wait for the read after a reload before saying it never came. */
const READ_BACK_TIMEOUT_MS = 20_000;

/** A networks change from the moment it is sent until a read shows whether it took. */
type NetworksCheck =
  | { phase: "applying"; change: NetworkChange }
  | { phase: "reading"; change: NetworkChange; configBefore: WifiNetworkConfigJson | null }
  | { phase: "done"; verdict: "applied" | "missing" | "unread" };

export function RouterSettingsTab({
  wifiConfig,
  dishStatus,
  routerReachable,
  viaAccount,
  unreachable,
  onConfigChanged,
}: {
  wifiConfig: WifiNetworkConfigJson | null;
  dishStatus: DishStatusJson | null;
  routerReachable: boolean | null;
  /** Whether `wifiConfig` was read through the account because the LAN could not
   *  serve it. What it says is the same either way; what still cannot be done
   *  from here is anything that dials the router directly. */
  viaAccount: boolean;
  /** Why the router is silent, when it is. Null while it is answering. */
  unreachable: RouterUnreachable | null;
  /** For a write that leaves the router up, which nothing else would re-read.
   *  A write that takes it down is covered by the read on its return instead. */
  onConfigChanged: () => void;
}) {
  const { t } = useTranslation();
  const meshNodes = Object.values(wifiConfig?.meshConfigs ?? {});
  const [addresses, setAddresses] = useRouterAddressState();
  const factoryResetViaAccountRef = useRef(false);
  // The DNS and network writes have no local path, so the controls are disabled up
  // front rather than failing at the moment Save is pressed.
  const account = useCloudAccount(true);
  const accountConnected = account.status === "ready";
  // A store still on its first read says nothing either way, and the retry loop
  // keeps flicking it back through "loading", so the first answer is remembered.
  const [accountAnswered, setAccountAnswered] = useState(false);
  if (!accountAnswered && account.status !== "loading") setAccountAnswered(true);
  // Read from the account rather than the router: a bypassed router answers
  // nothing on the LAN, so `wifiConfig` is silent exactly when the answer is yes.
  const bypassed = controllerBypassed(account.data);
  // Only the rows that ask the router something wait on it. The address is how a
  // silent router gets found again, so it stays live through every state below.
  const answering = routerReachable !== null && !unreachable && wifiConfig !== null;
  // What the config says is worth showing however it arrived — and the writes
  // beside it go through the account, not the LAN, so they were never waiting on
  // the router to answer here in the first place.
  const configKnown = wifiConfig !== null && (answering || viaAccount);
  const showDns = configKnown && !wifiConfig?.customDnsDisabled;
  const saveNameservers = async (nameservers: string[]) => {
    await applyRouterConfigUpdate({ kind: "customDns", nameservers });
    onConfigChanged();
  };

  // Held here rather than beside the network list: the reload takes this
  // machine's WiFi down with it, and the list unmounts while the router is silent.
  const [networksCheck, setNetworksCheck] = useState<NetworksCheck | null>(null);
  if (
    networksCheck?.phase === "reading" &&
    wifiConfig !== null &&
    wifiConfig !== networksCheck.configBefore
  ) {
    setNetworksCheck({
      phase: "done",
      verdict: networkChangeVisible(networksCheck.change, wifiConfig.networks)
        ? "applied"
        : "missing",
    });
  }
  const readingBack = networksCheck?.phase === "reading";
  useEffect(() => {
    if (!readingBack) return;
    const timeoutId = window.setTimeout(
      () =>
        setNetworksCheck((check) =>
          check?.phase === "reading" ? { phase: "done", verdict: "unread" } : check,
        ),
      READ_BACK_TIMEOUT_MS,
    );
    return () => window.clearTimeout(timeoutId);
  }, [readingBack]);

  const verdictCopy = {
    applied: t("networks.checkApplied"),
    missing: t("networks.checkMissing"),
    unread: t("networks.checkUnread"),
  };

  return (
    <>
      {routerReachable === null && <Loading message={t("settings.contactingRouter")} />}
      {/* Branch on the diagnosis rather than on `routerReachable` again: it is
          derived from that same flag, so this cannot render an empty callout. */}
      {unreachable && <Callout tone='error'>{unreachable.message}</Callout>}

      {networksCheck?.phase === "applying" && (
        <ApplyingNetworkSettings
          onDone={() => {
            setNetworksCheck({
              phase: "reading",
              change: networksCheck.change,
              configBefore: wifiConfig,
            });
            onConfigChanged();
          }}
        />
      )}
      {networksCheck?.phase === "done" && (
        <Callout
          tone={networksCheck.verdict === "applied" ? "info" : "error"}
          onDismiss={() => setNetworksCheck(null)}
          dismissLabel={t("common.close")}
          className='mt-3'
        >
          {verdictCopy[networksCheck.verdict]}
        </Callout>
      )}

      {configKnown && (
        <>
          <SectionLabel>{t("settings.networks")}</SectionLabel>
          <NetworksSection
            networks={wifiConfig?.networks ?? []}
            disabled={!accountConnected || networksCheck?.phase === "applying"}
            onApply={async (update) => {
              await applyRouterConfigUpdate(update);
              // The router is about to answer somewhere else, and this is the
              // setting that decides where the app looks for it.
              const change = update.change;
              const main = wifiConfig?.networks?.[0];
              if (
                change.action === "edit" &&
                change.subnet !== undefined &&
                change.domain === main?.domain &&
                change.subnet !== main?.ipv4
              ) {
                const updatedAddresses = await routerAddressHost()?.write(
                  routerAddressForSubnet(change.subnet),
                );
                if (updatedAddresses?.ok) setAddresses(updatedAddresses.addresses);
              }
              setNetworksCheck({ phase: "applying", change });
            }}
          />
          {showDns && (
            <ContentFilterSection
              config={wifiConfig}
              disabled={!accountConnected}
              onSave={saveNameservers}
            />
          )}

          {meshNodes.length > 0 && (
            <>
              <SectionLabel>{t("settings.meshNodes")}</SectionLabel>
              {meshNodes.map((node, nodeIndex) => (
                <SettingRow
                  key={nodeIndex}
                  title={node.displayName ?? t("settings.meshNode")}
                  caption={
                    node.hardwareVersion
                      ? t("settings.meshHardware", { version: node.hardwareVersion })
                      : undefined
                  }
                >
                  <Badge tone={node.auth !== "MESH_AUTH_TRUSTED" ? "critical" : "neutral"}>
                    {node.auth === "MESH_AUTH_TRUSTED"
                      ? t("settings.meshTrusted")
                      : (node.auth ?? t("common.unknown"))}
                  </Badge>
                </SettingRow>
              ))}
            </>
          )}

          {wifiConfig?.boot?.evenSideSoftwareVersion && (
            <SettingRow
              title={t("settings.routerFirmware")}
              caption={t("settings.routerCountry", { country: wifiConfig.countryCode ?? "—" })}
            >
              <span className='font-mono text-[12px] text-muted-foreground tabular-nums'>
                {wifiConfig.boot.evenSideSoftwareVersion}
              </span>
            </SettingRow>
          )}
        </>
      )}

      <SectionLabel>{t("settings.maintenance")}</SectionLabel>
      <DangerAction
        title={t("settings.rebootRouter")}
        caption={answering ? t("settings.rebootRouterDesc") : t("settings.routerUnavailable")}
        buttonLabel={t("settings.reboot")}
        slideLabel={t("settings.slideRebootRouter")}
        confirmLabel={t("settings.rebootRouter")}
        disabled={!answering}
        onRun={async () => {
          const routerClient = await DishClient.load("router");
          await routerClient.reboot();
          return t("settings.rebootRouterSent");
        }}
      />
      <DangerAction
        title={t("settings.factoryResetRouter")}
        caption={
          answering || accountConnected
            ? t("settings.factoryResetRouterDesc")
            : t("settings.factoryResetRouterNeeds")
        }
        buttonLabel={t("settings.factoryReset")}
        slideLabel={t("settings.slideFactoryResetRouter")}
        confirmLabel={t("settings.factoryResetRouter")}
        warning={t("settings.factoryResetRouterWarning")}
        disabled={!answering && !accountConnected}
        onArm={() => {
          // Freeze the target transport when the user arms the reset so a LAN
          // blip mid-confirmation cannot silently redirect a local reset to the
          // account's cloud router (which may belong to another kit).
          factoryResetViaAccountRef.current = !answering;
        }}
        onRun={async () => {
          // A bypassed router is off the LAN, which is exactly when a reset is
          // wanted: the account reaches it there and nothing local does.
          if (factoryResetViaAccountRef.current) {
            await applyRouterConfigUpdate({ kind: "factoryReset" });
            return t("settings.factoryResetRouterSentViaAccount");
          }
          await (await DishClient.load("router")).factoryReset();
          return t("settings.factoryResetRouterSent");
        }}
      />
      <CollapsibleSection title={t("settings.advanced")}>
        {addresses && (
          <>
            <SectionLabel>{t("settings.connection")}</SectionLabel>
            <RouterAddressRow
              addresses={addresses}
              onChanged={(next) => {
                setAddresses(next);
                onConfigChanged();
              }}
            />
          </>
        )}
        {showDns && (
          <>
            <SectionLabel>{t("settings.dns")}</SectionLabel>
            <CustomDnsSection
              nameservers={wifiConfig?.nameservers ?? []}
              disabled={!accountConnected}
              onSave={saveNameservers}
            />
          </>
        )}
        <SectionLabel>{t("settings.bypass")}</SectionLabel>
        <BypassSection
          reported={bypassed}
          routerAnswering={answering}
          dishPresence={routerPresence(dishStatus)}
          // A failed read is not an absent session, and bypass is what fails reads.
          disabled={!accountAnswered || account.status === "not-connected"}
          accountAnswering={accountConnected}
          onReload={account.reload}
          onSave={async (enabled) => {
            await applyRouterConfigUpdate({ kind: "bypass", enabled });
          }}
        />
      </CollapsibleSection>
    </>
  );
}
