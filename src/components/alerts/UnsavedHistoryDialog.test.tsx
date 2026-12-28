import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, render } from "vitest-browser-react";
import "../../i18n";
import { UnsavedHistoryDialog } from "./UnsavedHistoryDialog";

const FILE = "/data/alerts.ndjson";
const text = () => document.body.textContent ?? "";
const button = (label: string) =>
  [...document.querySelectorAll("button")].find((found) => found.textContent === label);

describe("UnsavedHistoryDialog", () => {
  afterEach(() => {
    cleanup();
    delete window.dishlink;
  });

  test("given: the desktop app, should: name the file and offer to show it", async () => {
    const showUnsavedFile = vi.fn();
    window.dishlink = { showUnsavedFile } as unknown as Window["dishlink"];
    render(<UnsavedHistoryDialog unsaved={{ filePath: FILE, reason: "refused" }} />);

    await expect.poll(text).toContain("alerts.ndjson");
    expect(text()).not.toContain(FILE);
    button("Show file")!.click();
    expect(showUnsavedFile).toHaveBeenCalledOnce();
  });

  test("given: a browser, should: give the whole path and nothing to open it", async () => {
    render(<UnsavedHistoryDialog unsaved={{ filePath: FILE, reason: "refused" }} />);

    await expect.poll(text).toContain(FILE);
    expect(button("Show file")).toBeUndefined();
  });

  test("given: a full disk, should: say so rather than blame the file", async () => {
    render(<UnsavedHistoryDialog unsaved={{ filePath: FILE, reason: "diskFull" }} />);

    await expect.poll(text).toContain("disk is full");
    expect(text()).not.toContain(FILE);
  });

  test("given: it was closed, should: stay closed as the failure is reported again", async () => {
    const unsaved = { filePath: FILE, reason: "refused" } as const;
    const screen = await render(<UnsavedHistoryDialog unsaved={unsaved} />);
    await expect.poll(() => button("Got it")).toBeDefined();
    button("Got it")!.click();
    await expect.poll(text).not.toContain(FILE);

    await screen.rerender(<UnsavedHistoryDialog unsaved={{ ...unsaved }} />);
    expect(text()).not.toContain(FILE);
  });
});
