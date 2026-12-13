// The per-device history belongs to an open panel. It is a reading per second for
// every device on the network, so keeping it after the panel has gone costs tens
// of megabytes nothing is drawing, and reusing it on the next open leaves out
// whatever the recorder has since folded into minutes.

import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, render } from "vitest-browser-react";
import { useRouterNetwork } from "./useRouterNetwork";

const DEVICE = "1000";
const START_MS = Date.UTC(2026, 11, 12, 12);
const MINUTE_MS = 60_000;

/** What the recorder holds: minutes for the long reach, seconds for the recent. */
let minutes: number[] = [];
let seconds: number[] = [];
let seeds = 0;
/** While set, tails wait for it instead of answering at once. */
let holdTail: Promise<void> | null = null;
let heldTails = 0;

vi.mock("@core/dishClient", () => ({
  DishClient: {
    load: async () => ({
      getWifiClients: async () => [],
      getWifiConfig: async () => ({ countryCode: "US" }),
    }),
  },
}));

vi.mock("../lib/routerStatusFeed", () => ({ subscribeRouterStatus: () => () => {} }));

vi.mock("../lib/apiHost", () => ({
  apiRequest: async (path: string) => {
    const since = Number(new URLSearchParams(path.split("?")[1]).get("since") ?? 0);
    const reading = { key: DEVICE, macAddress: "02:00:00:00:00:01", downMbps: 1, upMbps: 1 };
    const samples = seconds.filter((at) => at > since).map((atMs) => ({ ...reading, atMs }));
    const history = minutes.map((at) => ({ ...reading, minute: at / 1000 }));
    if (path === "/api/clients?hours=6&samples=1") {
      seeds += 1;
      return new Response(JSON.stringify({ history, samples }));
    }
    const reply = new Response(JSON.stringify({ samples }));
    if (!holdTail) return reply;
    heldTails += 1;
    // Held at the body, the last point a close can slip in before it is merged.
    const held = holdTail;
    return { ok: true, json: () => held.then(() => reply.json()) };
  },
}));

function Panel({ open }: { open: boolean }) {
  const { throughputHistory } = useRouterNetwork(open);
  const times = (throughputHistory.get(DEVICE) ?? []).map((sample) => sample.timestampMs);
  return <span data-testid='held'>{JSON.stringify(times)}</span>;
}

const heldTimes = (): number[] =>
  JSON.parse(document.querySelector('[data-testid="held"]')?.textContent ?? "null");

async function settle() {
  for (let i = 0; i < 12; i += 1) await vi.advanceTimersByTimeAsync(0);
}

beforeEach(() => {
  vi.useFakeTimers({ now: START_MS });
  seeds = 0;
  heldTails = 0;
  holdTail = null;
  minutes = [START_MS - 60 * MINUTE_MS];
  seconds = [START_MS - 2_000, START_MS - 1_000];
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

test("given: a panel that closes, should: let go of the device history", async () => {
  const screen = await render(<Panel open />);
  await settle();
  expect(heldTimes()).toEqual([...minutes, ...seconds]);

  await screen.rerender(<Panel open={false} />);
  await settle();

  expect(heldTimes()).toEqual([]);
});

test("given: a panel reopened after the recorder moved on, should: show the time it was closed", async () => {
  const screen = await render(<Panel open />);
  await settle();
  await screen.rerender(<Panel open={false} />);

  // An hour on, the seconds from before are gone and only minutes cover the gap.
  const reopenedMs = START_MS + 60 * MINUTE_MS;
  vi.setSystemTime(reopenedMs);
  minutes = [...minutes, START_MS, START_MS + 20 * MINUTE_MS];
  seconds = [reopenedMs - 2_000, reopenedMs - 1_000];
  await screen.rerender(<Panel open />);
  await settle();

  expect(heldTimes()).toEqual([...minutes, ...seconds]);
  expect(seeds).toBe(2);
});

test("given: a reply that lands after the panel closed, should: not bring the history back", async () => {
  const screen = await render(<Panel open />);
  await settle();

  let release = () => {};
  holdTail = new Promise((resolve) => (release = resolve));
  seconds = [...seconds, START_MS + 500];
  await vi.advanceTimersByTimeAsync(1_000);
  expect(heldTails).toBe(1);

  await screen.rerender(<Panel open={false} />);
  release();
  await settle();
  expect(heldTimes()).toEqual([]);

  // Nor leave a fragment behind that the next open would take for a full seed.
  holdTail = null;
  await screen.rerender(<Panel open />);
  await settle();
  expect(heldTimes()).toEqual([...minutes, ...seconds]);
});

test("given: a panel left open, should: keep its history and add to it", async () => {
  await render(<Panel open />);
  await settle();
  seconds = [...seconds, START_MS + 500];
  await vi.advanceTimersByTimeAsync(1_000);
  await settle();

  expect(seeds).toBe(1);
  expect(heldTimes()).toEqual([...minutes, ...seconds]);
});
