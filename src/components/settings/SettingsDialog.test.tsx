import { useState } from "react";
import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { page, userEvent } from "vitest/browser";
import { AnimatePresence } from "motion/react";
import { SettingsDialog, SettingsPage } from "./SettingsDialog";

function Settings({ busy }: { busy: boolean }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  return (
    <div style={{ height: 300 }}>
      <input aria-label='Note' value={note} onChange={(event) => setNote(event.target.value)} />
      <button onClick={() => setOpen(true)}>Open filter</button>
      <AnimatePresence>
        {open && (
          <SettingsPage title='Filter' busy={busy} onBack={() => setOpen(false)}>
            <div style={{ height: 120 }}>Filter choices</div>
          </SettingsPage>
        )}
      </AnimatePresence>
    </div>
  );
}

async function mount(busy = false) {
  const onClose = vi.fn();
  await render(
    <SettingsDialog onClose={onClose}>
      <Settings busy={busy} />
    </SettingsDialog>,
  );
  return { onClose };
}

const frame = () =>
  document.querySelector<HTMLElement>("[data-slide-page]")!.parentElement!.parentElement!;
const pages = () => [...document.querySelectorAll<HTMLElement>("[data-slide-page]")];
const opener = () => page.getByRole("button", { name: "Open filter" });
const back = () => page.getByRole("button", { name: "Back" });
const choices = () => page.getByText("Filter choices");

async function midSlide(click: () => void) {
  const rest = frame().getBoundingClientRect().left;
  click();
  return vi.waitFor(
    () => {
      const [settings, filter] = pages().map((element) => element.getBoundingClientRect().left);
      expect(filter).toBeDefined();
      expect(settings).not.toBe(rest);
      expect(filter).not.toBe(rest);
      return { settings: settings - rest, filter: filter - rest };
    },
    { interval: 4 },
  );
}

test("a page slides in from the right, over settings leaving to the left", async () => {
  await mount();
  const offsets = await midSlide(() => (opener().element() as HTMLElement).click());
  expect(offsets.filter).toBeGreaterThan(0);
  expect(offsets.settings).toBeLessThan(0);
  await expect.element(page.getByRole("heading", { name: "Filter" })).toBeVisible();
});

test("the window eases straight from one page's height to the other's", async () => {
  await mount();
  const heightsDuring = async (click: () => void) => {
    const heights = [frame().offsetHeight];
    click();
    const start = performance.now();
    while (performance.now() - start < 700) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      heights.push(frame().offsetHeight);
    }
    return heights;
  };

  const opening = await heightsDuring(() => (opener().element() as HTMLElement).click());
  expect(opening[0]).toBe(300);
  expect(opening.at(-1)).toBeLessThan(300);
  expect(opening).toEqual([...opening].sort((a, b) => b - a));
  expect(new Set(opening).size).toBeGreaterThan(4);

  const closing = await heightsDuring(() => (back().element() as HTMLElement).click());
  expect(closing.at(-1)).toBe(300);
  expect(closing).toEqual([...closing].sort((a, b) => a - b));
  expect(new Set(closing).size).toBeGreaterThan(4);
});

test("back brings the settings in again as they were left", async () => {
  await mount();
  await page.getByLabelText("Note").fill("half written");
  await opener().click();
  await vi.waitFor(() => expect(frame().offsetHeight).toBeLessThan(300));
  expect(pages()[0].inert).toBe(true);

  await back().click();
  await expect.element(choices()).not.toBeInTheDocument();
  await expect.element(page.getByRole("heading", { name: "Settings" })).toBeVisible();
  await expect.element(page.getByLabelText("Note")).toHaveValue("half written");
  await vi.waitFor(() => {
    expect(frame().offsetHeight).toBe(300);
    expect(frame().style.height).toBe("");
    expect(document.activeElement).toBe(opener().element());
  });
  expect(pages()[0].inert).toBe(false);
});

test("Escape leaves the page first, and settings second", async () => {
  const { onClose } = await mount();
  await opener().click();
  await expect.element(choices()).toBeVisible();

  await userEvent.keyboard("{Escape}");
  await expect.element(choices()).not.toBeInTheDocument();
  expect(onClose).not.toHaveBeenCalled();

  await userEvent.keyboard("{Escape}");
  expect(onClose).toHaveBeenCalledOnce();
});

test("nothing leaves a page that is still sending", async () => {
  const { onClose } = await mount(true);
  await opener().click();
  await expect.element(choices()).toBeVisible();
  await expect.element(back()).toBeDisabled();
  await expect.element(page.getByRole("button", { name: "Close" })).not.toBeInTheDocument();

  await userEvent.keyboard("{Escape}");
  await expect.element(choices()).toBeVisible();
  expect(onClose).not.toHaveBeenCalled();
});
