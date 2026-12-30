// How often to keep asking a router that has stopped answering.
//
// A silent router is not always one that will be back. The kit may be in bypass
// mode, have no router at all, or sit behind another brand's router wearing the
// same address — which refuses instantly, so polling at the normal 5 Hz would
// knock on a stranger's door five times a second for as long as this runs.
//
// This only ever withholds requests; a router that is answering is never delayed.

import { routerSilenceExpected, type RouterPresence } from "../core/routerPresence.ts";

/** Silence shorter than this is a slow reply or a dropped link: retry at full rate. */
export const BRIEF_SILENCE_MS = 10_000;
/** The longest a router the dish still vouches for is left alone. */
export const SILENT_RETRY_MS = 5_000;
/** How long the dish's word that no router is expected has to agree with the silence. */
export const EXPECTED_AFTER_MS = 60_000;
export const EXPECTED_RETRY_MS = 60_000;

export class RouterBackoff {
  private silentSinceMs: number | null = null;
  private lastAskedMs = 0;

  answered(): void {
    this.silentSinceMs = null;
  }

  missed(nowMs: number): void {
    this.silentSinceMs ??= nowMs;
  }

  /**
   * Whether the router may be asked now; a yes during a silence claims the turn.
   *
   * `presence` is read on every call, so the dish listing the router again ends a
   * long wait at once rather than when it would have run out.
   */
  mayAsk(nowMs: number, presence: RouterPresence | null): boolean {
    if (this.silentSinceMs === null) return true;
    if (nowMs < this.silentSinceMs) this.silentSinceMs = nowMs;
    const silentForMs = nowMs - this.silentSinceMs;
    if (silentForMs >= BRIEF_SILENCE_MS) {
      const expected = routerSilenceExpected(presence) && silentForMs >= EXPECTED_AFTER_MS;
      const waitMs = expected ? EXPECTED_RETRY_MS : SILENT_RETRY_MS;
      if (nowMs >= this.lastAskedMs && nowMs - this.lastAskedMs < waitMs) return false;
    }
    this.lastAskedMs = nowMs;
    return true;
  }
}
