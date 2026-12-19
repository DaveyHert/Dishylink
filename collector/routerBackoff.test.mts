import { describe, expect, it } from "vitest";
import { RouterBackoff } from "./routerBackoff.mts";
import type { RouterPresence } from "../core/routerPresence.ts";

const SECOND = 1_000;
const MINUTE = 60 * SECOND;
const START = 1_000_000;

/** Polls at 5 Hz against a router that refuses instantly, and returns when it was asked. */
function asksDuring(
  backoff: RouterBackoff,
  fromMs: number,
  toMs: number,
  presence: RouterPresence | null,
): number[] {
  const asked: number[] = [];
  for (let at = fromMs; at < toMs; at += 200) {
    if (!backoff.mayAsk(START + at, presence)) continue;
    asked.push(at);
    backoff.missed(START + at);
  }
  return asked;
}

describe("RouterBackoff", () => {
  it("never holds back a router that answers", () => {
    const backoff = new RouterBackoff();
    for (let at = 0; at < MINUTE; at += 200) {
      expect(backoff.mayAsk(START + at, "bypassed")).toBe(true);
      backoff.answered();
    }
  });

  it("retries a brief silence at full rate, then every five seconds", () => {
    const backoff = new RouterBackoff();
    expect(asksDuring(backoff, 0, 10 * SECOND, "present")).toHaveLength(50);
    expect(asksDuring(backoff, 10 * SECOND, 10 * MINUTE, "present").length).toBeLessThanOrEqual(
      118,
    );
  });

  it.each(["bypassed", "absent"] as const)("asks a %s router once a minute", (presence) => {
    const backoff = new RouterBackoff();
    asksDuring(backoff, 0, 2 * MINUTE, presence);
    expect(asksDuring(backoff, 2 * MINUTE, 12 * MINUTE, presence)).toHaveLength(10);
  });

  it("does not take an unreachable dish as word that no router is expected", () => {
    const backoff = new RouterBackoff();
    asksDuring(backoff, 0, 2 * MINUTE, null);
    expect(asksDuring(backoff, 2 * MINUTE, 3 * MINUTE, null).length).toBeGreaterThan(10);
  });

  it("asks again as soon as the dish lists the router", () => {
    const backoff = new RouterBackoff();
    asksDuring(backoff, 0, 3 * MINUTE + 10 * SECOND, "bypassed");
    expect(backoff.mayAsk(START + 3 * MINUTE + 11 * SECOND, "bypassed")).toBe(false);
    expect(backoff.mayAsk(START + 3 * MINUTE + 11 * SECOND, "present")).toBe(true);
  });

  it("returns to full rate on the first answer", () => {
    const backoff = new RouterBackoff();
    asksDuring(backoff, 0, 5 * MINUTE, "bypassed");
    backoff.answered();
    expect(asksDuring(backoff, 5 * MINUTE, 5 * MINUTE + SECOND, "bypassed")).toHaveLength(5);
  });
});
