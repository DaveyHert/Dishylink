// Full client manager backed by the router's gRPC API. Two tabs (Devices /
// Nodes), and a drill-in for whichever row is selected.
//
// This file is the router: it owns the tab, resolves `selectedKey` to a node or
// a device, and hands off. The rows and both detail views live beside it.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import {
  CLIENTS_POLL_MS,
  CLOUD_CLIENTS_POLL_MS,
  type RouterNetwork,
} from "../../hooks/useRouterNetwork";
import { useRadioTemps } from "../../hooks/useRadioTemps";
import { useSelfIdentity } from "../../hooks/useSelfIdentity";
import { useRememberSelfDevice } from "../../hooks/useRememberSelfDevice";
import { matchesSelf, selfIdentified } from "../../lib/selfIdentity";
import { selfDeviceHost } from "../../lib/selfDeviceHost";
import {
  accountRosterNoticeDismissed,
  setAccountRosterNoticeDismissed,
} from "../../lib/accountRosterNotice";
import { requestPanel } from "../../hooks/usePanelRouting";
import { useCloudAccount } from "../../hooks/useCloudAccount";
import { AccountRequiredNotice } from "../shared/AccountRequiredNotice";
import { AccountRosterOffer } from "./AccountRosterOffer";
import { inlineLinkButton } from "../ui/action-button";
import type { RouterUnreachable } from "../../lib/routerDiagnosis";
import { DetailsModal } from "../ui/details-modal";
import { Loading } from "../ui/loading";
import { Callout } from "../ui/callout";
import { SegmentedControl } from "../ui/segmented-control";
import { SlidePages } from "../ui/slide-pages";
import { RouterIcon } from "../../assets/icons/RouterIcon";
import { DeviceDetail } from "./DeviceDetail";
import { RulesTab } from "./rules/RulesTab";
import { NodeDetail } from "./NodeDetail";
import { DeviceRow, NetworkRow } from "./NetworkRow";
import { buildNodeRoster } from "./nodeRoster";
import { DeviceMergePrompt } from "../shared/DeviceMergePrompt";
import { useOuiRegistry } from "../../hooks/useOuiRegistry";
import { useClientTotals } from "../../hooks/useClientTotals";
import { useNow } from "../../hooks/useNow";
import { usageKey } from "@core/clientUsage";
import { clientHasCounters, type WifiClientJson } from "@core/dishClient";
import { clientEntryKey, displayName, isClientDevice, liveThroughputMbps } from "./networkFormat";
import type { MemberCandidate } from "./rules/allowanceTerms";
import { PauseAllButton } from "./PauseAllButton";
import { ScheduledPauseDialog } from "./ScheduledPauseDialog";
import { ScheduledPauseOverview } from "./ScheduledPauseOverview";
import { useDeviceGroups } from "../../hooks/useDeviceGroups";

export function NetworkPanel({
  network,
  unreachable,
  initialSelectedKey = null,
  onClose,
}: {
  network: RouterNetwork;
  /** Why the router is silent, when it is. Null while it is answering. */
  unreachable: RouterUnreachable | null;
  /** A device to open on, as its `clientEntryKey`: set when another surface
   *  (an event's detail) links to a device. */
  initialSelectedKey?: string | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  // A path, so back from a device opened through a node returns to the node.
  const [path, setPath] = useState<string[]>(initialSelectedKey ? [initialSelectedKey] : []);

  return (
    <DetailsModal
      title={t("navigation.network")}
      size='wide'
      onClose={onClose}
      onBack={path.length > 0 ? () => setPath(path.slice(0, -1)) : undefined}
    >
      <NetworkPanelBody
        network={network}
        unreachable={unreachable}
        selectedKey={path.at(-1) ?? null}
        depth={path.length}
        onSelect={(entryKey) => setPath([...path, entryKey])}
      />
    </DetailsModal>
  );
}

function NetworkPanelBody({
  network,
  unreachable,
  selectedKey,
  depth,
  onSelect,
}: {
  network: RouterNetwork;
  unreachable: RouterUnreachable | null;
  /** Devices select by `clientEntryKey` (MAC alone is not unique — cloned-MAC
   *  devices share one); nodes select by their MAC. */
  selectedKey: string | null;
  depth: number;
  onSelect: (entryKey: string) => void;
}) {
  const { t } = useTranslation();
  const [tab, setTab] = useState<"connected" | "nodes" | "rules">("connected");
  // Kept here because the list unmounts while a detail is open.
  const listScroll = useRef(0);
  const [schedulingPause, setSchedulingPause] = useState(false);
  useOuiRegistry();
  // Radio temps come from the historian, not the router directly. Poll only
  // while the panel is mounted (i.e. the Network panel is open).
  const radio = useRadioTemps();
  // The viewer's own address(es), to flag "This device" in the list.
  const { self, resolved: selfResolved } = useSelfIdentity();
  useRememberSelfDevice(network.clients, network.clientsSource, self);
  // The odometer's records, for the split-record question below the device list.
  // The rows themselves come from the router and know nothing about stored totals.
  const { totals, mergeCandidates, aliases, writeError, answerMerge } = useClientTotals();
  const nowMs = useNow(30_000);
  // Both halves of what pausing needs, so the list can name whichever is missing.
  const { status: cloudStatus } = useCloudAccount(true);
  // Two different questions. Whether pausing works at all is the same condition
  // the control itself uses, so the list explains exactly what it hides. Whether
  // to say "sign in" is narrower: a session that is held but unreachable is a
  // connection fault, and sending someone to sign in over one is a dead end.
  const accountUnavailable = cloudStatus !== "loading" && cloudStatus !== "ready";
  const needsAccount = cloudStatus === "not-connected";
  const needsSelfDevice = selfDeviceHost() !== null && selfResolved && !selfIdentified(self);
  // The same two conditions a single device's pause control needs: an account
  // to send the writes, and knowing which row is this device, without which a
  // pause of "everything else" could take this device too.
  const bulkPauseAvailable = cloudStatus === "ready" && selfIdentified(self);
  const isViewer = (device: WifiClientJson) => matchesSelf(device, self);
  // Schedules already on the recorder: the overview lists them, and the quick
  // form checks them so it updates one rather than creating a twin.
  const deviceGroups = useDeviceGroups();

  /** The LAN is silent and the account is answering in its place. */
  const viaCloud = network.clientsSource === "cloud";
  const [noticeDismissed, setNoticeDismissed] = useState(accountRosterNoticeDismissed);
  // The router answering again retires the dismissal, so the next outage is
  // surfaced as the fresh event it is rather than inheriting an older answer.
  if (noticeDismissed && network.clientsSource === "lan") setNoticeDismissed(false);
  useEffect(() => {
    if (network.clientsSource === "lan") setAccountRosterNoticeDismissed(false);
  }, [network.clientsSource]);

  const devices = useMemo(() => network.clients.filter(isClientDevice), [network.clients]);
  // The viewer's own device pins to the top (like the app), then by throughput.
  //
  // Ordered on the rates captured with the roster rather than the live ones: the
  // sort key is throughput, and re-sorting on every 1 Hz rate tick reorders the
  // list once a second under a header promising 5 s. This holds the order until
  // there is a new roster to order.
  const sortedDevices = useMemo(() => {
    return [...devices].sort((a, b) => {
      const selfDelta = Number(matchesSelf(b, self)) - Number(matchesSelf(a, self));
      if (selfDelta !== 0) return selfDelta;
      return (
        liveThroughputMbps(b, network.ratesAtRoster) - liveThroughputMbps(a, network.ratesAtRoster)
      );
    });
  }, [devices, self, network.ratesAtRoster]);

  // A merged device goes on answering the router under its old id, so everything
  // keyed by the odometer resolves through this first. The live-roster maps
  // (rates, throughput history) do not: they are keyed by what the router said.
  const resolveMeterKey = useCallback((key: string) => aliases.get(key) ?? key, [aliases]);

  // Both lists, deduped: neither is the network on its own. The odometer knows
  // devices that are away, the roster knows devices nothing has been counted for.
  const meterCandidates = useMemo(() => {
    const byKey = new Map<string, MemberCandidate>();
    for (const total of totals ?? []) {
      const clientKey = resolveMeterKey(usageKey(total.clientId, total.macAddress));
      byKey.set(clientKey, {
        clientKey,
        name: total.name?.trim() || total.macAddress,
        macAddress: total.macAddress,
        active: false,
        lastSeenMs: total.lastSeenMs,
      });
    }
    for (const client of devices) {
      const clientKey = resolveMeterKey(usageKey(client.clientId, client.macAddress));
      const held = byKey.get(clientKey);
      byKey.set(clientKey, {
        clientKey,
        name: displayName(client, t),
        macAddress: client.macAddress ?? held?.macAddress ?? "",
        active: true,
        lastSeenMs: held?.lastSeenMs ?? 0,
        hasCounters: clientHasCounters(client),
      });
    }
    return [...byKey.values()];
  }, [totals, devices, resolveMeterKey, t]);

  if (network.routerReachable === null) {
    return <Loading message={t("settings.contactingRouter")} />;
  }
  // Branch on the diagnosis rather than on `routerReachable` again: it is
  // derived from that same flag, so this cannot render an empty callout.
  //
  // A roster read through the account is not a degraded stand-in for this list —
  // it IS this list, from the one reader that still reaches the router. So the
  // silence is explained above the devices rather than shown instead of them.
  if (unreachable && !viaCloud) {
    return (
      <div>
        <Callout tone='error'>{unreachable.message}</Callout>
        {needsAccount ? (
          <div className='mt-3 text-[12.5px] text-muted-foreground'>
            <AccountRequiredNotice />
          </div>
        ) : (
          <AccountRosterOffer
            status={network.accountRosterStatus}
            error={network.accountRosterError}
            onConnect={network.readRosterViaAccount}
          />
        )}
      </div>
    );
  }

  const nodes = buildNodeRoster(network.clients, network.wifiConfig, t);

  const selectedNode = selectedKey
    ? nodes.find((node) => node.client?.macAddress === selectedKey)
    : null;
  const selected = selectedKey
    ? network.clients.find((client) => clientEntryKey(client) === selectedKey)
    : null;

  let detail: React.ReactNode = null;
  if (selectedNode) {
    detail = (
      <NodeDetail
        node={selectedNode}
        wifiConfig={network.wifiConfig}
        routerStatus={network.routerStatus}
        radios={radio.current}
        self={self}
        onSelect={onSelect}
        onRename={network.renameMeshNode}
      />
    );
  } else if (selected) {
    detail = (
      <DeviceDetail
        client={selected}
        rates={network.rates}
        liveRatesAvailable={!viaCloud}
        historianAnswering={network.historianAnswering}
        routerReachable={network.routerReachable}
        rosterRefreshMs={viaCloud ? CLOUD_CLIENTS_POLL_MS : CLIENTS_POLL_MS}
        total={network.totals.get(usageKey(selected.clientId, selected.macAddress))}
        history={
          network.throughputHistory.get(usageKey(selected.clientId, selected.macAddress)) || []
        }
        upstreamName={
          nodes.find((node) => node.client?.macAddress === selected.upstreamMacAddress)?.name
        }
        isThisDevice={matchesSelf(selected, self)}
        viewerIdentified={selfIdentified(self)}
        meterCandidates={meterCandidates}
        resolveMeterKey={resolveMeterKey}
        onRename={network.renameClient}
      />
    );
  }

  const list = (
    <div>
      <SegmentedControl
        variant='glider'
        label={t("network.viewLabel")}
        className='mb-3.5'
        value={tab}
        onChange={setTab}
        options={[
          {
            value: "connected",
            label: <TabLabel text={t("network.tabConnected")} count={devices.length} />,
          },
          { value: "nodes", label: <TabLabel text={t("network.tabNodes")} count={nodes.length} /> },
          { value: "rules", label: <TabLabel text={t("network.tabRules")} /> },
        ]}
      />

      {/* Above both tabs: everything under them is coming from the account, not
          from the router on this network. */}
      {viaCloud && !noticeDismissed && (
        <Callout
          tone='info'
          className='mb-2.5'
          dismissLabel={t("network.dismissNote")}
          onDismiss={() => {
            setAccountRosterNoticeDismissed(true);
            setNoticeDismissed(true);
          }}
        >
          {unreachable ? `${unreachable.message} ` : ""}
          {t("network.cloudRosterNote", { seconds: CLOUD_CLIENTS_POLL_MS / 1000 })}
        </Callout>
      )}

      {tab === "connected" && (
        <>
          {viaCloud && network.accountRosterError && (
            <div className='mb-2 text-[11.5px] text-destructive'>{network.accountRosterError}</div>
          )}
          {/* Pauses already scheduled, switchable without leaving the list. */}
          <ScheduledPauseOverview deviceGroups={deviceGroups} />
          <ListSection
            scrollRef={listScroll}
            actions={
              bulkPauseAvailable && sortedDevices.length > 0 ? (
                <>
                  <PauseAllButton devices={sortedDevices} isViewer={isViewer} />
                  <ScheduledPauseDialog
                    devices={sortedDevices}
                    isViewer={isViewer}
                    deviceGroups={deviceGroups}
                    open={schedulingPause}
                    onOpenChange={setSchedulingPause}
                  />
                </>
              ) : undefined
            }
            caption={`${t("network.deviceCount", { count: devices.length })} · ${
              viaCloud
                ? network.accountRosterError
                  ? t("network.viaAccountStale")
                  : t("network.viaAccount", { seconds: CLOUD_CLIENTS_POLL_MS / 1000 })
                : t("network.liveFromRouter", { seconds: CLIENTS_POLL_MS / 1000 })
            }`}
          >
            {sortedDevices.map((client, index) => (
              <DeviceRow
                key={clientEntryKey(client) ?? index}
                client={client}
                self={self}
                onSelect={onSelect}
              />
            ))}
          </ListSection>
          {(accountUnavailable || needsSelfDevice) && (
            <Callout tone='info' iconSeverity='warn' className='mt-2.5'>
              <Trans
                i18nKey={
                  accountUnavailable && needsSelfDevice
                    ? "network.pauseDisabledBoth"
                    : accountUnavailable
                      ? "network.pauseDisabledAccount"
                      : "network.pauseDisabledSelf"
                }
                values={{
                  action: needsAccount ? t("network.signIn") : t("network.reconnect"),
                }}
                components={{
                  account: (
                    <button
                      type='button'
                      className={inlineLinkButton}
                      onClick={() => requestPanel("account")}
                    />
                  ),
                  settings: (
                    <button
                      type='button'
                      className={inlineLinkButton}
                      onClick={() => requestPanel("settings", "app")}
                    />
                  ),
                }}
              />
            </Callout>
          )}
          {/* The device list is where a split record is noticed — one name on two
              entries — so the question belongs here as well as on the usage panel.
              Outside ListSection, whose rows scroll within a fixed height: a
              question placed among them would sit below the fold on a busy network.
              Both surfaces read the same candidate list, so answering in one closes
              it in the other on the next refresh. */}
          <DeviceMergePrompt
            candidates={mergeCandidates}
            totals={totals ?? []}
            nowMs={nowMs}
            onAnswer={(candidate, same) => void answerMerge(candidate, same)}
          />
          {/* A refused write removes the prompt optimistically, so without this the
              answer would appear to have been taken until the next reload. */}
          {writeError && <div className='py-2.5 text-[12.5px] text-destructive'>{writeError}</div>}
        </>
      )}

      {tab === "nodes" && (
        <ListSection caption={t("network.nodesCaption")}>
          {nodes.map((node) => (
            <NetworkRow
              key={node.key}
              icon={<RouterIcon size={20} className={!node.connected ? "opacity-35" : undefined} />}
              name={node.name}
              sub={node.status}
              band={
                node.devices.length
                  ? t("network.deviceCount", { count: node.devices.length })
                  : undefined
              }
              showChevron={node.connected}
              disabled={!node.connected}
              onClick={() => node.client?.macAddress && onSelect(node.client.macAddress)}
            />
          ))}
        </ListSection>
      )}

      {tab === "rules" && <RulesTab candidates={meterCandidates} />}
    </div>
  );

  return (
    <SlidePages
      pageKey={detail && selectedKey ? selectedKey : "list"}
      depth={detail ? depth : 0}
      className='-mx-[22px] px-[22px]'
    >
      {detail ?? list}
    </SlidePages>
  );
}

function TabLabel({ text, count }: { text: string; count?: number }) {
  if (count === undefined) return text;
  return (
    <>
      {text} <span className='ml-[3px] font-mono text-[11px] tabular-nums opacity-60'>{count}</span>
    </>
  );
}

/** Caption line plus the scrolling row list — identical framing on both tabs. */
function ListSection({
  caption,
  actions,
  scrollRef,
  children,
}: {
  caption: string;
  /** Small controls at the caption's right, acting on the whole list. */
  actions?: React.ReactNode;
  scrollRef?: React.RefObject<number>;
  children: React.ReactNode;
}) {
  const rowsRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (rowsRef.current && scrollRef) rowsRef.current.scrollTop = scrollRef.current;
  }, [scrollRef]);

  return (
    <>
      <div
        className='flex items-center justify-between gap-2 text-[11.5px] font-medium text-muted-foreground'
        style={{ marginBottom: 8 }}
      >
        <span className='min-w-0 truncate'>{caption}</span>
        {/* Negative margin keeps the caption line its own height with the buttons in it. */}
        {actions && <span className='-my-1 flex flex-none items-center gap-1.5'>{actions}</span>}
      </div>
      <div
        ref={rowsRef}
        onScroll={(event) => {
          if (scrollRef) scrollRef.current = event.currentTarget.scrollTop;
        }}
        className='thin-scroll flex max-h-[660px] flex-col gap-1.5 overflow-y-auto'
      >
        {children}
      </div>
    </>
  );
}
