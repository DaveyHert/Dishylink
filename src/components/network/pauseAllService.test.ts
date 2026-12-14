// What the bulk-pause service guarantees: which devices it will touch, that a
// failure part-way through does not abandon the rest, and that every device's
// outcome is reported so the UI can name the ones that did not take.

import { beforeEach, describe, expect, it, vi } from "vitest";
import type { WifiClientJson } from "@core/dishClient";
import { applyPauseAll, pauseableDevices, pauseTargets } from "./pauseAllService";

const setPaused = vi.fn<(clientId: number, paused: boolean) => Promise<void>>();

vi.mock("../../lib/routerClientUpdate", () => ({
  setRouterClientPaused: (clientId: number, paused: boolean) => setPaused(clientId, paused),
}));

const device = (clientId: number, blocked = false, name?: string): WifiClientJson => ({
  clientId,
  macAddress: `aa:bb:cc:00:00:0${clientId}`,
  givenName: name,
  blocked,
  role: "CLIENT",
});

beforeEach(() => {
  setPaused.mockReset();
  setPaused.mockResolvedValue(undefined);
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

const nobody = () => false;
const nameOf = (entry: WifiClientJson) => entry.givenName ?? `device ${entry.clientId}`;

describe("pauseableDevices", () => {
  it("leaves out the viewer's own device and anything with no router id", () => {
    const devices: WifiClientJson[] = [
      device(1),
      device(2),
      { macAddress: "aa:bb:cc:00:00:99", role: "CLIENT" },
    ];
    const isViewer = (entry: WifiClientJson) => entry.clientId === 1;
    expect(pauseableDevices(devices, isViewer).map((entry) => entry.clientId)).toEqual([2]);
  });

  it("leaves out the viewer's device when it is known only by its address", () => {
    // No clientId for the viewer: matched by MAC alone, as the rows do.
    const isViewer = (entry: WifiClientJson) => entry.macAddress === "aa:bb:cc:00:00:02";
    expect(
      pauseableDevices([device(1), device(2), device(3)], isViewer).map((entry) => entry.clientId),
    ).toEqual([1, 3]);
  });
});

describe("pauseTargets", () => {
  it("given: pausing, should: skip devices already paused", () => {
    const targets = pauseTargets([device(1), device(2, true), device(3)], nobody, true, nameOf);
    expect(targets.map((target) => target.clientId)).toEqual([1, 3]);
  });

  it("given: unpausing, should: touch only devices that are paused", () => {
    const targets = pauseTargets(
      [device(1), device(2, true), device(3, true)],
      nobody,
      false,
      nameOf,
    );
    expect(targets.map((target) => target.clientId)).toEqual([2, 3]);
  });

  it("given: the viewer is paused, should: never include it, even when unpausing", () => {
    const isViewer = (entry: WifiClientJson) => entry.clientId === 2;
    const targets = pauseTargets([device(1, true), device(2, true)], isViewer, false, nameOf);
    expect(targets.map((target) => target.clientId)).toEqual([1]);
  });

  it("names each target the way it is given", () => {
    const [target] = pauseTargets([device(4, false, "Tablet")], nobody, true, nameOf);
    expect(target.name).toBe("Tablet");
  });
});

describe("applyPauseAll", () => {
  it("given: every write succeeds, should: report each device as successful", async () => {
    const progress: number[] = [];
    const results = await applyPauseAll(
      [
        { clientId: 1, name: "Laptop" },
        { clientId: 2, name: "Tablet" },
      ],
      true,
      (update) => progress.push(update.done),
    );

    expect(results.map((result) => result.outcome)).toEqual(["success", "success"]);
    expect(setPaused.mock.calls).toEqual([
      [1, true],
      [2, true],
    ]);
    // Reported after each write, so the counter advances as it goes.
    expect(progress).toEqual([1, 2]);
  });

  it("given: a write fails part-way, should: carry on and record the failure", async () => {
    setPaused
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("gateway timeout"))
      .mockResolvedValueOnce(undefined);

    const results = await applyPauseAll(
      [
        { clientId: 1, name: "Laptop" },
        { clientId: 2, name: "Tablet" },
        { clientId: 3, name: "Console" },
      ],
      false,
      () => {},
    );

    expect(results.map((result) => result.outcome)).toEqual(["success", "failed", "success"]);
    expect(results[1].error).toBe("gateway timeout");
    // The third device was still attempted — one failure does not abandon the run.
    expect(setPaused).toHaveBeenCalledTimes(3);
  });

  it("given: every write fails, should: still resolve rather than throw", async () => {
    setPaused.mockRejectedValue(new Error("offline"));

    const results = await applyPauseAll([{ clientId: 7, name: "Phone" }], true, () => {});

    expect(results).toEqual([{ clientId: 7, name: "Phone", outcome: "failed", error: "offline" }]);
  });

  it("given: nothing to do, should: report nothing and write nothing", async () => {
    const results = await applyPauseAll([], true, () => {});
    expect(results).toEqual([]);
    expect(setPaused).not.toHaveBeenCalled();
  });
});
