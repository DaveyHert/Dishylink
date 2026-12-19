// The dashboard renders about once a second, hidden or not. Each render that reaches
// a dock tile queues Motion work for the next drawn frame, and a hidden window draws
// none, so what matters is that a render with nothing new for the toolbar stops short
// of it.

import { AnimatePresence, frame, motion } from "motion/react";
import { afterEach, expect, describe, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { AppToolbar } from "./AppToolbar";

afterEach(() => vi.restoreAllMocks());

const onSelect = () => {};

/** The toolbar where App puts it: inside the dashboard's own fade. */
const dashboard = (activeId: string | null, reading: number) => (
  <AnimatePresence initial={false} mode='wait'>
    <motion.div key='dashboard' animate={{ opacity: 1 }}>
      <output>{reading}</output>
      <AppToolbar activeId={activeId} onSelect={onSelect} />
    </motion.div>
  </AnimatePresence>
);

describe("AppToolbar", () => {
  test("queues no frame work when only the readings around it change", async () => {
    const screen = await render(dashboard(null, 0));
    const queued = vi.spyOn(frame, "read");
    for (let reading = 1; reading <= 5; reading++) {
      await screen.rerender(dashboard(null, reading));
    }
    expect(document.querySelector("output")?.textContent).toBe("5");
    expect(queued).not.toHaveBeenCalled();
  });

  test("still lights the panel that opens", async () => {
    const screen = await render(dashboard(null, 0));
    expect(document.querySelector("[aria-current=page]")).toBeNull();
    await screen.rerender(dashboard("network", 0));
    expect(document.querySelectorAll("[aria-current=page]")).toHaveLength(1);
  });
});
