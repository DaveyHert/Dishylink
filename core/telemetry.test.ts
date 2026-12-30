import { describe, expect, it } from "vitest";
import type { DishHistoryJson } from "./dishClient";
import { decodeHistoryWindow, decodeOutageEvents } from "./telemetry";

describe("malformed Starlink telemetry replies", () => {
  it("sanitizes string NaN, Infinity, and negative values in history ring buffers", () => {
    const malformed = {
      current: "2",
      popPingLatencyMs: ["NaN", 24.5] as unknown as number[],
      popPingDropRate: ["Infinity", -0.5] as unknown as number[],
      downlinkThroughputBps: ["NaN", 50_000_000] as unknown as number[],
      uplinkThroughputBps: [-10, 5_000_000] as unknown as number[],
      powerIn: ["NaN", 42] as unknown as number[],
    } as DishHistoryJson;

    const { samples } = decodeHistoryWindow(malformed, 1_700_000_000_000);
    expect(samples).toHaveLength(2);
    expect(samples[0]).toMatchObject({
      latencyMs: null,
      dropRate: 0,
      downlinkBps: 0,
      uplinkBps: 0,
      powerW: 0,
    });
    expect(samples[1]).toMatchObject({
      latencyMs: 24.5,
      dropRate: 0,
      downlinkBps: 50_000_000,
      uplinkBps: 5_000_000,
      powerW: 42,
    });
  });

  it("ignores non-integer BigInt timestamps in outage and event logs instead of throwing", () => {
    const malformed = {
      outages: [
        {
          cause: "NO_SCHEDULE",
          startTimestampNs: "not-a-bigint",
          durationNs: "2000000000",
        },
      ],
      eventLog: {
        events: [
          {
            startTimestampNs: "bad-ts",
            durationNs: "also-bad",
            reason: "EVENT_REASON_OUTAGE_UNKNOWN",
            severity: "EVENT_SEVERITY_WARNING",
          },
        ],
      },
    } as unknown as DishHistoryJson;

    expect(() => decodeOutageEvents(malformed)).not.toThrow();
    expect(decodeOutageEvents(malformed)).toEqual([]);
  });
});
