// Where this host dials the dish and the router, as the window sees it.
//
// The value is the host's, not the window's: the desktop app's recorder dials
// both boxes with no window open, so an address kept here alone would be
// invisible to the thing that needs it most.
//
// One value per window, not per component: the router diagnosis reads it for
// the whole session while the settings row that changes it comes and goes.

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { routerAddressHost, type RouterAddress } from "../lib/routerAddressHost";

let addresses: RouterAddress | null = null;
let saves = 0;
let reading: Promise<void> | null = null;
const listeners = new Set<() => void>();
const changeListeners = new Set<(next: RouterAddress) => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Fires when the configured router address changes after an initial read or save. */
export function subscribeRouterAddressChange(listener: (next: RouterAddress) => void): () => void {
  changeListeners.add(listener);
  return () => {
    changeListeners.delete(listener);
  };
}

function publish(next: RouterAddress, explicit = false): void {
  const changed = explicit || (addresses !== null && addresses.router !== next.router);
  addresses = next;
  for (const listener of listeners) listener();
  if (changed) {
    for (const listener of changeListeners) listener(next);
  }
}

/** Null until the host answers, and forever on hosts that cannot offer the
 *  choice — which is what keeps the settings rows out of a plain browser tab. */
export function useRouterAddressState(): [RouterAddress | null, (next: RouterAddress) => void] {
  const host = routerAddressHost();
  const current = useSyncExternalStore(
    subscribe,
    () => addresses,
    () => null,
  );

  // Read on every mount, not once: another tab may have changed the stored
  // address since this window last asked.
  useEffect(() => {
    if (!host || reading) return;
    const savesAtStart = saves;
    reading = host
      .read()
      .then((value) => {
        // A save that landed while this read was in flight is the newer value.
        if (saves === savesAtStart) publish(value);
      })
      .finally(() => {
        reading = null;
      });
  }, [host]);

  const setAddresses = useCallback((next: RouterAddress) => {
    saves += 1;
    publish(next, true);
  }, []);
  return [host ? current : null, setAddresses];
}
