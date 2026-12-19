// Pause or unpause every device but the viewer's own, from the Connected tab's
// caption. Which way it goes is read from the roster's `blocked` flags, never
// from what was last asked for, so it cannot claim a pause the router did not
// take.

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AlertCircleIcon } from "lucide-react";
import { PauseIcon } from "../../assets/icons/PauseIcon";
import type { WifiClientJson } from "@core/dishClient";
import { Button } from "../ui/button";
import { RevealButton } from "./RevealButton";
import { Callout } from "../ui/callout";
import { SpinLoader } from "../loaders/SpinLoader";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  applyPauseAll,
  pauseableDevices,
  pauseTargets,
  type BulkPauseProgress,
  type IsViewer,
  type PauseResult,
  type PauseTarget,
} from "./pauseAllService";
import { displayName } from "./networkFormat";

export function PauseAllButton({
  devices,
  isViewer,
}: {
  devices: WifiClientJson[];
  isViewer: IsViewer;
}) {
  const { t } = useTranslation();
  const nameOf = (device: WifiClientJson) => displayName(device, t);
  const [confirming, setConfirming] = useState(false);
  /** The devices ticked in the confirmation, by router id. All of them to start. */
  const [chosen, setChosen] = useState<ReadonlySet<number>>(new Set());
  const [progress, setProgress] = useState<BulkPauseProgress | null>(null);
  const [results, setResults] = useState<PauseResult[] | null>(null);
  /** Which way the last run went, so a retry repeats it rather than flipping it. */
  const [lastDirection, setLastDirection] = useState<"pause" | "unpause">("pause");

  // State comes from the roster, never from what we asked for.
  const pauseable = pauseableDevices(devices, isViewer);
  const anyPaused = pauseable.some((d) => d.blocked === true);
  const busy = progress !== null;

  const failed = results?.filter((result) => result.outcome === "failed") ?? [];

  const run = async (pausing: boolean, targets: PauseTarget[]) => {
    if (busy || targets.length === 0) return;
    setLastDirection(pausing ? "pause" : "unpause");
    setResults(null);
    setProgress({ done: 0, total: targets.length, results: [] });
    const final = await applyPauseAll(targets, pausing, (next) => setProgress({ ...next }));
    setProgress(null);
    setResults(final);
  };

  if (pauseable.length === 0) return null;

  // What a pause would touch: everything not already paused.
  const offered = pauseTargets(devices, isViewer, true, nameOf);
  // Counted against what is listed now: the roster refreshes while the dialog is
  // open, and a tick for a device since paused or gone must not count.
  const picked = offered.filter((target) => chosen.has(target.clientId));
  const allChosen = picked.length === offered.length;
  const toggle = (clientId: number) =>
    setChosen((held) => {
      const next = new Set(held);
      if (next.has(clientId)) next.delete(clientId);
      else next.add(clientId);
      return next;
    });

  const directionLabel =
    lastDirection === "pause" ? t("pauseAll.pausing") : t("pauseAll.unpausing");

  const label =
    busy && progress
      ? `${directionLabel} ${t("pauseAll.progress", { done: progress.done, total: progress.total })}`
      : anyPaused
        ? t("pauseAll.unpauseAll")
        : t("pauseAll.pauseAll");

  return (
    <>
      {!busy && failed.length > 0 && (
        <RevealButton
          variant='ghost'
          className='text-destructive hover:text-destructive'
          icon={<AlertCircleIcon />}
          label={`${t("pauseAll.partialFail", { count: failed.length })} · ${t("pauseAll.retryFailed")}`}
          onClick={() =>
            void run(
              lastDirection === "pause",
              failed.map((result) => ({ clientId: result.clientId, name: result.name })),
            )
          }
        />
      )}
      <RevealButton
        variant='secondary'
        disabled={busy}
        open={busy}
        className='disabled:cursor-not-allowed'
        icon={
          busy ? (
            <SpinLoader variant='segment' size={12} label={directionLabel} />
          ) : (
            <PauseIcon size={12} playing={!anyPaused} />
          )
        }
        label={label}
        onClick={() => {
          if (anyPaused) void run(false, pauseTargets(devices, isViewer, false, nameOf));
          else {
            setResults(null);
            setChosen(new Set(offered.map((target) => target.clientId)));
            setConfirming(true);
          }
        }}
      />

      <Dialog
        open={confirming}
        onOpenChange={(next) => {
          if (!busy) setConfirming(next);
        }}
      >
        <DialogContent
          showCloseButton={false}
          className='glass-panel gap-3 sm:max-w-md'
          overlayClassName='bg-black/30 backdrop-blur-[2px]'
        >
          <DialogHeader>
            <DialogTitle className='text-[19px] leading-snug'>
              {allChosen
                ? t("pauseAll.confirmTitle")
                : t("pauseAll.confirmTitleSome", { count: picked.length })}
            </DialogTitle>
          </DialogHeader>
          {/* The wrapper carries the description id, so the note is still what the
              dialog is announced with. */}
          <DialogDescription asChild>
            <div>
              <Callout>
                {allChosen
                  ? t("pauseAll.confirmBody", { count: offered.length })
                  : t("pauseAll.confirmBodySome")}
              </Callout>
            </div>
          </DialogDescription>

          <div className='flex flex-col gap-1'>
            <button
              type='button'
              className='cursor-pointer self-end text-[12px] text-muted-foreground transition-colors hover:text-foreground'
              onClick={() =>
                setChosen(allChosen ? new Set() : new Set(offered.map((target) => target.clientId)))
              }
            >
              {allChosen ? t("pauseAll.selectNone") : t("pauseAll.selectAll")}
            </button>
            <div className='thin-scroll flex max-h-[200px] flex-col gap-0.5 overflow-y-auto rounded-lg border border-border/50 bg-[color-mix(in_srgb,var(--ink)_3%,transparent)] p-2'>
              {offered.map((target) => (
                <label
                  key={target.clientId}
                  className='flex cursor-pointer items-center gap-2.5 rounded-md px-1.5 py-1 transition-colors hover:bg-[color-mix(in_srgb,var(--ink)_6%,transparent)]'
                >
                  <input
                    type='checkbox'
                    checked={chosen.has(target.clientId)}
                    onChange={() => toggle(target.clientId)}
                    className='size-3.5 accent-primary'
                  />
                  <span className='min-w-0 flex-1 truncate text-[12.5px] text-foreground'>
                    {target.name}
                  </span>
                  <span className='text-[11px] text-muted-foreground'>
                    {t("pauseAll.deviceActive")}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <DialogFooter className='mt-1 gap-2'>
            <Button
              variant='outline'
              className='cursor-pointer sm:min-w-28'
              disabled={busy}
              onClick={() => setConfirming(false)}
            >
              {t("common.cancel")}
            </Button>
            <Button
              className='cursor-pointer sm:min-w-28'
              disabled={busy || picked.length === 0}
              onClick={() => {
                setConfirming(false);
                void run(true, picked);
              }}
            >
              {allChosen
                ? t("pauseAll.confirmAction")
                : t("pauseAll.confirmActionSome", { count: picked.length })}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
