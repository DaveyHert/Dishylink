// The desktop odometer: the shared core with an on-disk snapshot behind it.
//
// All the accounting — reset-aware deltas, clientId keying, monthly buckets,
// re-anchoring across a factory reset — lives in ClientTotalsCore, shared with
// the extension's IndexedDB-backed recorder. This adds only the fs persistence:
// restore the snapshot at startup, write it back on snapshot(). The default
// MAX_GAP window (a ~1 Hz recorder's ceiling) is right for the historian's poll.

import { existsSync, readFileSync } from "node:fs";
import { ensureParentDirectory, markUnread, writeJsonAtomically } from "./jsonLinesFile.mts";
import {
  ClientTotalsCore,
  migrateSnapshot,
  VERSION,
  type ClientTotal,
} from "../core/clientTotals.ts";

export type { ClientTotal };

export class ClientTotalsStore extends ClientTotalsCore {
  private readOnlyFutureVersion = false;

  constructor(private readonly filePath: string) {
    super();
    ensureParentDirectory(filePath);
    this.restore();
  }

  private restore(): void {
    if (!existsSync(this.filePath)) return;
    try {
      // Buckets with no clientId are normal here — a device that has not been
      // seen since it was keyed by MAC adopts its clientId on the next poll (see
      // adoptOrCreate).
      const raw = JSON.parse(readFileSync(this.filePath, "utf8")) as { version?: unknown } | null;
      if (
        raw &&
        typeof raw === "object" &&
        typeof raw.version === "number" &&
        raw.version > VERSION
      ) {
        this.readOnlyFutureVersion = true;
        return;
      }
      const persisted = migrateSnapshot(raw);
      if (persisted) {
        this.loadSnapshot(persisted);
      } else {
        markUnread(this.filePath);
      }
    } catch {
      // unreadable snapshot: preserve the damaged file rather than clobbering it
      markUnread(this.filePath);
    }
  }

  /** Persist so a restart resumes the running totals rather than seeding anew. */
  snapshot(): void {
    if (this.readOnlyFutureVersion) return;
    try {
      writeJsonAtomically(this.filePath, this.toSnapshot());
    } catch {
      // a failed snapshot costs at most the interval's accumulation on a restart
    }
  }
}
