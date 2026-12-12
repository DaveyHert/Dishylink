// A panel closed before its first answer arrives has to leave nothing running. Its
// timers start only once that answer is in, and against a silent router that is
// seconds after the panel has gone, with the cleanup that would stop them behind it.
//
// Its own file because the sibling's mocks answer at once, and what matters here is
// a reply that is still outstanding.

import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, render } from "vitest-browser-react";
import { CLIENTS_POLL_MS, useRouterNetwork } from "./useRouterNetwork";

/** Settles the outstanding request of each kind, or null when none is waiting. */
let answerRouter: ((answered: boolean) => void) | null = null;
let answerTail: (() => void) | null = null;
let routerRequests = 0;
let tailRequests = 0;

vi.mock("@core/dishClient", () => ({
  DishClient: {
    load: async () => ({
      getWifiClients: () => {
        routerRequests += 1;
        return new Promise((resolve, reject) => {
          answerRouter = (answered) =>
            answered ? resolve([]) : reject(new Error("router unreachable"));
        });
      },
      getWifiConfig: async () => ({ countryCode: "US" }),
    }),
  },
}));

vi.mock("../lib/routerStatusFeed", () => ({ subscribeRouterStatus: () => () => {} }));

vi.mock("../lib/apiHost", () => ({
  apiRequest: (path: string) => {
    const reply = () => new Response("{}", { status: 200 });
    // The seed read; only the tail that follows the first roster is held back.
    if (path === "/api/clients?hours=6&samples=1") return Promise.resolve(reply());
    tailRequests += 1;
    return new Promise((resolve) => {
      answerTail = () => resolve(reply());
    });
  },
}));

function Panel({ open }: { open: boolean }) {
  useRouterNetwork(open);
  return null;
}

async function settle() {
  for (let i = 0; i < 8; i += 1) await vi.advanceTimersByTimeAsync(0);
}

beforeEach(() => {
  answerRouter = null;
  answerTail = null;
  routerRequests = 0;
  tailRequests = 0;
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

test.each([
  ["misses", false],
  ["answers", true],
])("given: a panel closed before the router %s, should: poll no more", async (_, answered) => {
  const screen = await render(<Panel open />);
  await settle();
  expect(routerRequests).toBe(1);

  await screen.rerender(<Panel open={false} />);
  answerRouter?.(answered);
  await settle();
  answerTail?.();
  await settle();
  await vi.advanceTimersByTimeAsync(CLIENTS_POLL_MS * 3);

  expect(routerRequests).toBe(1);
  expect(tailRequests).toBe(0);
});

test("given: a panel closed while its first samples load, should: poll no more", async () => {
  const screen = await render(<Panel open />);
  await settle();
  answerRouter?.(true);
  await settle();
  expect(tailRequests).toBe(1);

  await screen.rerender(<Panel open={false} />);
  answerTail?.();
  await settle();
  await vi.advanceTimersByTimeAsync(CLIENTS_POLL_MS * 3);

  expect(routerRequests).toBe(1);
  expect(tailRequests).toBe(1);
});

test("given: a panel left open, should: keep polling", async () => {
  await render(<Panel open />);
  await settle();
  answerRouter?.(true);
  await settle();
  answerTail?.();
  await settle();
  await vi.advanceTimersByTimeAsync(CLIENTS_POLL_MS);

  expect(routerRequests).toBe(2);
});
