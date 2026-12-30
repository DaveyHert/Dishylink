import { expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { page } from "vitest/browser";
import { NetworkPanel } from "./NetworkPanel";
import { TooltipProvider } from "../ui/tooltip";
import type { RouterNetwork } from "../../hooks/useRouterNetwork";
import type { WifiClientJson } from "@core/dishClient";
import { setApiHost } from "../../lib/apiHost";

setApiHost({
  transport: async () =>
    new Response(JSON.stringify({ rules: [], pauseEnforceable: false }), {
      headers: { "content-type": "application/json" },
    }),
});

vi.mock("../../lib/routerStatusFeed", () => ({ subscribeRouterStatus: () => () => {} }));

const NODE_MAC = "00:00:00:00:00:01";

const devices: WifiClientJson[] = Array.from({ length: 30 }, (_, index) => ({
  clientId: index + 1,
  macAddress: `aa:bb:cc:00:00:${String(index).padStart(2, "0")}`,
  givenName: `Device ${index + 1}`,
  ipAddress: `192.168.1.${index + 20}`,
  role: "CLIENT",
  iface: "RF_5GHZ",
  upstreamMacAddress: NODE_MAC,
}));

const network: RouterNetwork = {
  clients: [
    { macAddress: NODE_MAC, role: "REPEATER", givenName: "Upstairs node", deviceId: "Router-1" },
    ...devices,
  ],
  wifiConfig: null,
  routerReachable: true,
  clientsSource: "lan",
  historianAnswering: true,
  readRosterViaAccount: () => {},
  accountRosterStatus: "idle",
  accountRosterError: null,
  wifiConfigViaAccount: false,
  renameClient: async () => {},
  renameMeshNode: async () => {},
  throughputHistory: new Map(),
  rates: new Map(),
  ratesAtRoster: new Map(),
  totals: new Map(),
  routerStatus: null,
  refreshConfig: () => {},
};

const mount = () =>
  render(
    <TooltipProvider>
      <NetworkPanel network={network} unreachable={null} onClose={() => {}} />
    </TooltipProvider>,
  );

const pages = () => [...document.querySelectorAll<HTMLElement>("[data-slide-page]")];
const left = (element: HTMLElement) => element.getBoundingClientRect().left;
const settled = () =>
  vi.waitFor(() => {
    expect(pages()).toHaveLength(1);
    expect(pages()[0].style.opacity || "1").toBe("1");
  });
const back = () => page.getByRole("button", { name: "Back" });

async function pagesMidSlide(click: () => void) {
  const restingLeft = left(pages()[0]);
  click();
  return vi.waitFor(
    () => {
      const arriving = pages().find((element) => element.dataset.slidePage === "shown")!;
      const leaving = pages().find((element) => element.dataset.slidePage === "leaving")!;
      expect(left(leaving)).not.toBe(restingLeft);
      return { arriving: left(arriving) - restingLeft, leaving: left(leaving) - restingLeft };
    },
    { interval: 5 },
  );
}

test("a device slides in from the right, and back out the way it came", async () => {
  await mount();
  const row = page.getByRole("button", { name: /Device 3\b/ }).element() as HTMLElement;

  const opening = await pagesMidSlide(() => row.click());
  expect(opening.arriving).toBeGreaterThan(0);
  expect(opening.leaving).toBeLessThan(0);
  await settled();

  const closing = await pagesMidSlide(() => (back().element() as HTMLElement).click());
  expect(closing.arriving).toBeLessThan(0);
  expect(closing.leaving).toBeGreaterThan(0);
  await settled();
  await expect.element(page.getByText("Device 1", { exact: true })).toBeVisible();
});

test("the page being left cannot be used while it slides away", async () => {
  await mount();
  (page.getByRole("button", { name: /Device 3\b/ }).element() as HTMLElement).click();
  await vi.waitFor(() => expect(pages()).toHaveLength(2), { interval: 5 });
  expect(pages().map((element) => [element.dataset.slidePage, element.inert])).toContainEqual([
    "leaving",
    true,
  ]);
});

test("back returns the list to where it was scrolled", async () => {
  await mount();
  const rows = () =>
    page
      .getByRole("button", { name: /Device 1\b/ })
      .element()
      .closest<HTMLElement>(".overflow-y-auto")!;
  rows().scrollTop = 400;
  await vi.waitFor(() => expect(rows().scrollTop).toBe(400));
  // Clicked directly: a simulated pointer would scroll the row into view first.
  (page.getByRole("button", { name: /Device 12\b/ }).element() as HTMLElement).click();
  await settled();

  await back().click();
  await settled();
  expect(rows().scrollTop).toBe(400);
});

test("back from a node's device is the node, then the list", async () => {
  await mount();
  await page.getByText("Nodes").click();
  await page.getByRole("button", { name: /Upstairs node/ }).click();
  await settled();
  await page.getByRole("button", { name: /Device 2\b/ }).click();
  await settled();
  await expect.element(page.getByText("Connected devices")).not.toBeInTheDocument();

  await back().click();
  await settled();
  await expect.element(page.getByText("Connected devices")).toBeVisible();

  await back().click();
  await settled();
  await expect.element(page.getByRole("radio", { name: /Nodes/ })).toBeVisible();
  await expect.element(back()).not.toBeInTheDocument();
});

test("the panel gives up its fixed height once the slide is over", async () => {
  await mount();
  await page.getByRole("button", { name: /Device 3\b/ }).click();
  await settled();
  const frame = pages()[0].parentElement!.parentElement!;
  await vi.waitFor(() => {
    expect(frame.style.height).toBe("");
    expect(frame.style.overflow).toBe("");
  });
});
