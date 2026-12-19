// Pausing or unpausing many devices at once: which ones, and the writes.
//
// Writes go one at a time. Each is a cloud request the router applies on its
// own schedule, and one at a time gives an honest per-device count and a record
// of exactly which ones failed, so a retry touches only those.

import { setRouterClientPaused } from "../../lib/routerClientUpdate";
import type { WifiClientJson } from "@core/dishClient";

export interface PauseTarget {
  clientId: number;
  name: string;
}

export type DeviceOutcome = "success" | "failed";

export interface PauseResult {
  clientId: number;
  name: string;
  outcome: DeviceOutcome;
  error?: string;
}

export interface BulkPauseProgress {
  done: number;
  total: number;
  results: PauseResult[];
}

/** Whether a roster entry is the device viewing the dashboard. */
export type IsViewer = (device: WifiClientJson) => boolean;

/**
 * Pause or unpause each target in turn, reporting after every write. Never
 * throws: a failed write is recorded against its device and the run carries on.
 */
export async function applyPauseAll(
  targets: PauseTarget[],
  pausing: boolean,
  onProgress: (progress: BulkPauseProgress) => void,
): Promise<PauseResult[]> {
  const results: PauseResult[] = [];
  for (const target of targets) {
    let outcome: DeviceOutcome = "success";
    let error: string | undefined;
    try {
      await setRouterClientPaused(target.clientId, pausing);
    } catch (err) {
      outcome = "failed";
      error = (err as Error).message ?? "Unknown error";
    }
    results.push({ clientId: target.clientId, name: target.name, outcome, error });
    onProgress({ done: results.length, total: targets.length, results: [...results] });
  }
  return results;
}

/**
 * Devices a bulk pause may touch: never the viewer's own, since a device that
 * pauses itself has nothing left to unpause it with, and never one the router
 * gave no id to address it by.
 */
export function pauseableDevices(devices: WifiClientJson[], isViewer: IsViewer): WifiClientJson[] {
  return devices.filter((device) => device.clientId !== undefined && !isViewer(device));
}

/** The writes a pause or an unpause owes: pausing skips what is already paused,
 *  unpausing touches only what is. */
export function pauseTargets(
  devices: WifiClientJson[],
  isViewer: IsViewer,
  pausing: boolean,
  nameOf: (device: WifiClientJson) => string,
): PauseTarget[] {
  return pauseableDevices(devices, isViewer)
    .filter((device) => (pausing ? device.blocked !== true : device.blocked === true))
    .map((device) => ({ clientId: device.clientId as number, name: nameOf(device) }));
}
