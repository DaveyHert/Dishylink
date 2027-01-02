// Read-only account + usage from the user's own starlink.com session, via the
// host's /cloud/* binding. On-demand (fetched when a cloud surface opens), not a
// poll loop — this data changes slowly and must not depend on the historian.
//
// One session means one answer, so each endpoint is a single shared store rather
// than per-component state: every consumer reads the same snapshot, the first one
// to want it pays for the fetch, and a session change invalidates it for all of
// them at once. Per-component state gave one endpoint two independent lives —
// two fetches when two surfaces were open, and a satellite view still holding
// "not connected" after the account panel had signed in.

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { subscribeCloudSession } from "../lib/cloudHost";
import {
  fetchCloudAccount,
  fetchCloudUsage,
  CloudNotConnectedError,
  type CloudAccount,
  type CloudUsage,
} from "../lib/starlinkCloud";

type Status = "loading" | "ready" | "not-connected" | "error";

const RETRY_BASE_MS = 2_000;
const RETRY_MAX_MS = 30_000;

interface CloudStoreState<T> {
  data: T | null;
  status: Status;
}

interface CloudStore<T> {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => CloudStoreState<T>;
  /** Fetch unless this store is already loaded or in flight. */
  ensure: () => void;
  reload: () => void;
  /** Drop what we know; refetch if anyone is still watching. */
  invalidate: () => void;
}

function createCloudStore<T>(fetcher: () => Promise<T>): CloudStore<T> {
  const listeners = new Set<() => void>();
  // Held as one object so getSnapshot stays referentially stable between changes,
  // which is what useSyncExternalStore requires to avoid re-rendering forever.
  let snapshot: CloudStoreState<T> = { data: null, status: "loading" };
  let loaded = false;
  let inFlight = false;
  // Only the newest request may write; an invalidate mid-flight abandons the
  // older one rather than letting it land on top of fresher state. The request
  // itself is not aborted — it is shared, so one consumer unmounting must not
  // cancel it for the others.
  let token = 0;

  let retryTimer: ReturnType<typeof setTimeout> | null = null;
  let retryDelayMs = RETRY_BASE_MS;

  function set(next: CloudStoreState<T>) {
    snapshot = next;
    for (const listener of [...listeners]) listener();
  }

  function cancelRetry() {
    if (retryTimer !== null) clearTimeout(retryTimer);
    retryTimer = null;
    retryDelayMs = RETRY_BASE_MS;
  }

  /** Backed off so a network that is down for minutes is not dialled every
   *  second, and capped so it still recovers on its own once it returns. */
  function scheduleRetry() {
    if (retryTimer !== null || listeners.size === 0) return;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      retryDelayMs = Math.min(retryDelayMs * 2, RETRY_MAX_MS);
      if (listeners.size) load();
    }, retryDelayMs);
  }

  function load() {
    const mine = ++token;
    inFlight = true;
    // A refresh over data we already have keeps showing it rather than blanking
    // the surface back to a spinner.
    if (snapshot.status !== "ready") set({ data: snapshot.data, status: "loading" });
    fetcher()
      .then((data) => {
        if (mine !== token) return;
        loaded = true;
        inFlight = false;
        cancelRetry();
        set({ data, status: "ready" });
      })
      .catch((error: unknown) => {
        if (mine !== token) return;
        inFlight = false;
        const missing = error instanceof CloudNotConnectedError;
        // A refused session is an answer and stays answered. A transport failure
        // is not: the network changing under a request is exactly when this
        // fails, and it is also when the controls behind it matter most — the
        // bypass switch is unusable while this reads error, and turning bypass on
        // is itself what breaks the request. Latching here strands the only
        // control that undoes it.
        loaded = missing;
        // Same reason the status is not latched: a request that failed in
        // transit learned nothing, so it cannot be what discards the last answer.
        // Dropping it here swings every caption keyed on it once per retry, which
        // the panel's height animation then chases.
        set({ data: missing ? null : snapshot.data, status: missing ? "not-connected" : "error" });
        if (!missing) scheduleRetry();
      });
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      // A retry cannot be pending with nobody watching, so one arriving over a
      // failed read is what starts it.
      if (snapshot.status === "error" && !inFlight) scheduleRetry();
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) cancelRetry();
      };
    },
    getSnapshot: () => snapshot,
    ensure() {
      if (loaded || inFlight) return;
      cancelRetry();
      load();
    },
    reload() {
      loaded = false;
      cancelRetry();
      load();
    },
    invalidate() {
      loaded = false;
      token++; // abandon anything in flight against the old session
      inFlight = false;
      cancelRetry();
      // Drop the previous account's data immediately so signing out or switching
      // accounts never flashes stale account state while the next read runs.
      set({ data: null, status: "loading" });
      if (listeners.size) load();
    },
  };
}

const cloudAccountStore = createCloudStore(() => fetchCloudAccount());
const cloudUsageStore = createCloudStore(() => fetchCloudUsage());

// Connecting, disconnecting, or signing in through the host makes every cached
// answer wrong at once — including a cached "not connected".
subscribeCloudSession(() => {
  cloudAccountStore.invalidate();
  cloudUsageStore.invalidate();
});

const INACTIVE_SNAPSHOT: CloudStoreState<never> = { data: null, status: "loading" };

function useCloudStore<T>(
  store: CloudStore<T>,
  active: boolean,
): CloudStoreState<T> & { reload: () => void } {
  // Inactive consumers must not keep `listeners.size > 0` or trigger background
  // fetches/retries when a session changes while their surface is closed.
  const subscribe = useCallback(
    (listener: () => void) => (active ? store.subscribe(listener) : () => {}),
    [store, active],
  );
  const getSnapshot = useCallback(
    () => (active ? store.getSnapshot() : INACTIVE_SNAPSHOT),
    [store, active],
  );
  const snapshot = useSyncExternalStore(subscribe, getSnapshot);
  useEffect(() => {
    if (active) store.ensure();
  }, [store, active]);
  return { data: snapshot.data, status: snapshot.status, reload: store.reload };
}

export function useCloudAccount(
  active: boolean,
): CloudStoreState<CloudAccount> & { reload: () => void } {
  return useCloudStore(cloudAccountStore, active);
}

export function useCloudUsage(
  active: boolean,
): CloudStoreState<CloudUsage> & { reload: () => void } {
  return useCloudStore(cloudUsageStore, active);
}
