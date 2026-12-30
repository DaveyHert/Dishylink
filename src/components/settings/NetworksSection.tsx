// The router's WiFi networks, each one opening its editor, plus a way to add one.

import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { AnimatePresence } from "motion/react";
import { ChevronRightIcon, LockIcon, PlusIcon, WifiIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { WifiLanNetworkJson } from "@core/dishClient";
import { summarizeNetworks, type NetworkSummary, type NetworksUpdate } from "@core/routerNetworks";
import { NetworkEditorPage } from "./NetworkEditorPage";

/** The bands a network is on, and the options the official app calls out on its row.
 *  The router's two 5 GHz radios are one band to anyone joining, so they get one tag. */
function rowTags(network: NetworkSummary, t: TFunction): string[] {
  return [
    network.bands.includes("RF_2GHZ") && "2.4 GHz",
    network.bands.some((band) => band.startsWith("RF_5GHZ")) && "5 GHz",
    network.mode === "guest" && t("networks.modeGuest"),
    network.mode === "auto" && t("networks.modeAuto"),
    network.hidden && t("networks.tagHidden"),
    network.splitSsid !== null && t("networks.tagSplit"),
  ].filter((tag): tag is string => Boolean(tag));
}

const rowClass =
  "flex w-full items-center gap-3 rounded-lg px-1 py-[11px] text-left transition-colors enabled:cursor-pointer enabled:hover:bg-ink/[0.04] disabled:cursor-default";

export function NetworksSection({
  networks,
  disabled,
  onApply,
}: {
  networks: readonly WifiLanNetworkJson[];
  /** No account connected, so a write has nowhere to go. */
  disabled: boolean;
  /** Sends the change. The editor stays open, with the reason, if this throws. */
  onApply: (update: NetworksUpdate) => Promise<void>;
}) {
  const { t } = useTranslation();
  const summaries = summarizeNetworks(networks);
  const [editing, setEditing] = useState<NetworkSummary | "new" | null>(null);

  const caption = (network: NetworkSummary) => {
    if (disabled) return t("advanced.connectAccountToUse");
    if (!network.editable) return t("networks.notEditable");
    return network.subnet ?? undefined;
  };

  return (
    <>
      <div data-networks-list className='flex flex-col'>
        {summaries.map((network) => (
          <button
            key={network.domain}
            type='button'
            data-settings-row
            className={rowClass}
            disabled={disabled || !network.editable}
            onClick={() => setEditing(network)}
          >
            <WifiIcon className='size-4 shrink-0 text-muted-foreground' aria-hidden />
            <span className='min-w-0 flex-1'>
              <span className='block truncate text-[13.5px] font-semibold text-foreground'>
                {network.ssid}
              </span>
              {caption(network) && (
                <span className='mt-px block font-mono text-[11.5px] text-muted-foreground tabular-nums'>
                  {caption(network)}
                </span>
              )}
            </span>
            <span className='flex shrink-0 items-center gap-1.5'>
              {rowTags(network, t).map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
              {network.secured && (
                <LockIcon
                  className='ml-1 size-3.5 text-muted-foreground'
                  aria-label={t("networks.secured")}
                />
              )}
              {!disabled && network.editable && (
                <ChevronRightIcon className='size-4 text-muted-foreground' aria-hidden />
              )}
            </span>
          </button>
        ))}
        <button
          type='button'
          className='mt-2 flex w-full items-center gap-3 rounded-lg border border-dashed border-hairline px-3 py-2.5 text-left text-[13px] font-medium text-foreground transition-colors enabled:cursor-pointer enabled:hover:border-input enabled:hover:bg-ink/[0.03] disabled:opacity-50'
          disabled={disabled || summaries.length === 0}
          onClick={() => setEditing("new")}
        >
          <PlusIcon className='size-4 text-muted-foreground' aria-hidden />
          <span className='flex-1'>{t("networks.add")}</span>
          <ChevronRightIcon className='size-4 text-muted-foreground' aria-hidden />
        </button>
      </div>

      <AnimatePresence>
        {editing !== null && (
          <NetworkEditorPage
            network={editing === "new" ? null : editing}
            networks={networks}
            onClose={() => setEditing(null)}
            onApply={async (update) => {
              await onApply(update);
              setEditing(null);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
