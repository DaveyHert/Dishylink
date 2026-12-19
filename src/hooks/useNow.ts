// A ticking wall clock, for surfaces whose window is "the last N minutes from
// now" rather than "the last N minutes of data we hold".
//
// The two only diverge during an outage, which is when it matters. The dish
// stops answering, `samples` stops changing, and poll failures are swallowed
// without setting state (useDishTelemetry — "status polling owns the connection
// indicator"), so nothing triggers a render. Without a clock of its own a
// window would sit still while real time moved, showing a full chart of the
// last good hour. This is what keeps it advancing, so the unmeasured stretch
// grows on screen for as long as the outage lasts.

//
// Every caller on one interval shares one timer. The dashboard and each of its
// charts ask for the same second, and on timers of their own they rendered and
// painted it once apiece, a few milliseconds apart.

import { useCallback, useSyncExternalStore } from "react";

interface Clock {
  nowMs: number;
  timerId: number;
  listeners: Set<() => void>;
}

const clocks = new Map<number, Clock>();

function clockFor(intervalMs: number): Clock {
  let clock = clocks.get(intervalMs);
  if (!clock) {
    clock = { nowMs: Date.now(), timerId: 0, listeners: new Set() };
    clocks.set(intervalMs, clock);
  }
  return clock;
}

function subscribe(intervalMs: number, listener: () => void): () => void {
  const clock = clockFor(intervalMs);
  const tick = () => {
    clock.nowMs = Date.now();
    for (const notify of clock.listeners) notify();
  };
  if (clock.listeners.size === 0) clock.timerId = window.setInterval(tick, intervalMs);
  // Joining a minute clock late must not open a form on a time most of a minute old.
  if (Date.now() - clock.nowMs >= 1_000) tick();
  clock.listeners.add(listener);
  return () => {
    clock.listeners.delete(listener);
    if (clock.listeners.size === 0) window.clearInterval(clock.timerId);
  };
}

/** A stopped clock reads the time it stopped at, so the first reader after a pause
 *  winds it on; a running one answers with its last tick, the same to everyone. */
function read(intervalMs: number): number {
  const clock = clockFor(intervalMs);
  if (clock.listeners.size === 0 && Math.abs(Date.now() - clock.nowMs) >= intervalMs)
    clock.nowMs = Date.now();
  return clock.nowMs;
}

/** Wall-clock milliseconds, re-rendering the caller every `intervalMs`. */
export function useNow(intervalMs = 1_000): number {
  return useSyncExternalStore(
    useCallback((listener: () => void) => subscribe(intervalMs, listener), [intervalMs]),
    () => read(intervalMs),
  );
}
