// What a save sends is the whole risk here: every network goes back to the
// router, and any password it carries that nobody typed locks devices out.

import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, render } from "vitest-browser-react";
import { page } from "vitest/browser";
import type { WifiLanNetworkJson } from "@core/dishClient";
import { LocalizedError } from "@core/i18n/errors";
import { NetworksSection } from "./NetworksSection";
import { SettingsDialog } from "./SettingsDialog";

afterEach(cleanup);

const MASK = "•••••";

const bands = (ssid: string, auth: "authWpa2" | "authWpa2Wpa3") =>
  ["RF_2GHZ", "RF_5GHZ", "RF_5GHZ_HIGH"].map((band, index) => ({
    bssid: `aa:bb:cc:dd:ee:0${index}`,
    ssid,
    band,
    ifaceName: `ra${index}`,
    [auth]: { password: MASK },
  }));

const MAIN: WifiLanNetworkJson = {
  ipv4: "192.168.1.1/24",
  domain: "lan",
  vlan: 100,
  basicServiceSets: bands("StarL X", "authWpa2Wpa3"),
};

const ADDED: WifiLanNetworkJson = {
  ipv4: "192.168.2.1/24",
  domain: "lan1",
  vlan: 200,
  basicServiceSets: bands("DishyLink Test", "authWpa2"),
};

function mount(networks: WifiLanNetworkJson[] = [MAIN, ADDED], disabled = false) {
  const onApply = vi.fn().mockResolvedValue(undefined);
  render(
    <SettingsDialog onClose={() => {}}>
      <NetworksSection networks={networks} disabled={disabled} onApply={onApply} />
    </SettingsDialog>,
  );
  return { onApply };
}

const button = (name: string) => page.getByRole("button", { name, exact: true });

describe("NetworksSection", () => {
  test("lists every network with its subnet, and an Add network row", async () => {
    mount();
    await expect.element(page.getByText("StarL X")).toBeInTheDocument();
    await expect.element(page.getByText("DishyLink Test")).toBeInTheDocument();
    await expect.element(page.getByText("192.168.2.1/24")).toBeInTheDocument();
    await expect.element(page.getByText("Add network")).toBeInTheDocument();
  });

  test("tags a network with the options it has, as the official app does", async () => {
    const tagged = {
      ...ADDED,
      disableWhenOffline: true,
      basicServiceSets: bands("DishyLink Test", "authWpa2").map((set) => ({
        ...set,
        hidden: true,
        ...(set.band === "RF_2GHZ" ? { ssid: "DishyLink Test 2.4" } : {}),
      })),
    };
    mount([MAIN, tagged]);
    await expect.element(page.getByText("Auto", { exact: true })).toBeInTheDocument();
    await expect.element(page.getByText("Hidden", { exact: true })).toBeInTheDocument();
    await expect.element(page.getByText("Split", { exact: true })).toBeInTheDocument();
    expect(page.getByText("5 GHz hi").query()).toBeNull();
    // The two 5 GHz radios read as one band, once per network.
    expect(document.body.textContent?.match(/5 GHz/g)).toHaveLength(2);
    expect(document.body.textContent?.match(/2\.4 GHz/g)).toHaveLength(2);
  });

  test("offers no editing without an account to send it through", async () => {
    mount([MAIN], true);
    await expect
      .element(page.getByText("Connect your Starlink account to use this"))
      .toBeInTheDocument();
    expect(
      page
        .getByRole("button", { name: /StarL X/ })
        .element()
        .hasAttribute("disabled"),
    ).toBe(true);
  });

  test("sends the network's password with every other network's, and no unchanged subnet", async () => {
    const { onApply } = mount();
    await page.getByRole("button", { name: /DishyLink Test/ }).click();

    await page.getByLabelText("Password", { exact: true }).fill("fresh-pass-2");
    await button("Save").click();
    // Save stays pressable and says what is missing, rather than greying out.
    await expect.element(page.getByText("Required")).toBeInTheDocument();
    expect(page.getByLabelText("Password for StarL X").element().getAttribute("aria-invalid")).toBe(
      "true",
    );
    expect(page.getByRole("button", { name: "Apply" }).query()).toBeNull();

    await page.getByLabelText("Password for StarL X").fill("hunter2hunter2");
    await expect.element(page.getByText("Required")).not.toBeInTheDocument();
    await button("Save").click();
    await button("Apply").click();

    const [update] = onApply.mock.calls[0];
    expect(update).toStrictEqual({
      kind: "networks",
      change: {
        action: "edit",
        domain: "lan1",
        ssid: "DishyLink Test",
        splitSsid: null,
        hidden: false,
        mode: "default",
        password: "fresh-pass-2",
        subnet: undefined,
      },
      currentPasswords: [{ domain: "lan", ssid: "StarL X", password: "hunter2hunter2" }],
    });
    // The editor closes once the change is sent; the reload screen is the tab's.
    await expect.element(page.getByLabelText("Network name")).not.toBeInTheDocument();
  });

  test("with one network, asks for its name and one password, nothing else", async () => {
    const { onApply } = mount([MAIN]);
    await page.getByRole("button", { name: /StarL X/ }).click();
    await page.getByLabelText("Network name").fill("Home");
    await button("Save").click();
    await expect.element(page.getByText("Required")).toBeInTheDocument();

    await page.getByLabelText("Password", { exact: true }).fill("hunter2hunter2");
    expect(page.getByText("Other networks").query()).toBeNull();
    await button("Save").click();
    await button("Apply").click();

    expect(onApply.mock.calls[0][0]).toStrictEqual({
      kind: "networks",
      change: {
        action: "edit",
        domain: "lan",
        ssid: "Home",
        splitSsid: null,
        hidden: false,
        mode: "default",
        password: "hunter2hunter2",
        subnet: undefined,
      },
      currentPasswords: [],
    });
  });

  test("sends split, hidden and Guest as chosen, warning about hidden", async () => {
    const { onApply } = mount();
    await page.getByRole("button", { name: /DishyLink Test/ }).click();
    await page.getByLabelText("Password", { exact: true }).fill("guest-pass-1");
    await page.getByLabelText("Password for StarL X").fill("hunter2hunter2");
    await page.getByLabelText("Split 2.4 / 5 GHz networks").click();
    await expect
      .element(page.getByLabelText("2.4 GHz network name"))
      .toHaveValue("DishyLink Test 2.4");
    await page.getByLabelText("Hidden network").click();
    await expect
      .element(page.getByText(/require manually connecting each device/))
      .toBeInTheDocument();
    await page.getByRole("combobox", { name: "Network mode" }).click();
    await page.getByRole("option", { name: /^Guest/ }).click();
    await button("Save").click();
    await button("Apply").click();

    expect(onApply.mock.calls[0][0].change).toMatchObject({
      ssid: "DishyLink Test",
      splitSsid: "DishyLink Test 2.4",
      hidden: true,
      mode: "guest",
    });
  });

  test("keeps the only Default network in Default mode", async () => {
    mount([MAIN]);
    await page.getByRole("button", { name: /StarL X/ }).click();
    await expect
      .element(
        page.getByText("This is the only Default network, and the router needs at least one."),
      )
      .toBeInTheDocument();
    await page.getByRole("combobox", { name: "Network mode" }).click();
    expect(
      page
        .getByRole("option", { name: /^Guest/ })
        .element()
        .getAttribute("aria-disabled"),
    ).toBe("true");
  });

  test("explains the network modes on request", async () => {
    mount([MAIN]);
    await page.getByRole("button", { name: /StarL X/ }).click();
    await page.getByRole("button", { name: "What are network modes?" }).click();
    await expect.element(page.getByText(/A restricted mode for visitors/)).toBeInTheDocument();
  });

  test("opens a network with the options the router reports", async () => {
    const split = {
      ...ADDED,
      guest: true,
      basicServiceSets: bands("DishyLink Test", "authWpa2").map((set) => ({
        ...set,
        hidden: true,
        ...(set.band === "RF_2GHZ" ? { ssid: "DishyLink Test 2.4" } : {}),
      })),
    };
    mount([MAIN, split]);
    await page.getByRole("button", { name: /DishyLink Test/ }).click();

    await expect
      .element(page.getByLabelText("2.4 GHz network name"))
      .toHaveValue("DishyLink Test 2.4");
    expect(page.getByLabelText("Hidden network").element().getAttribute("aria-checked")).toBe(
      "true",
    );
    expect(page.getByRole("combobox", { name: "Network mode" }).element().textContent).toBe(
      "Guest",
    );
  });

  test("will not save dots typed in for another network's password", async () => {
    mount();
    await page.getByRole("button", { name: /DishyLink Test/ }).click();
    await page.getByLabelText("Password", { exact: true }).fill("guest-pass-1");
    await page.getByLabelText("Password for StarL X").fill("••••••••");

    await expect.element(page.getByText("Enter the password itself, not dots")).toBeInTheDocument();
    await button("Save").click();
    expect(page.getByRole("button", { name: "Apply" }).query()).toBeNull();
  });

  test("Delete points at the password it still needs", async () => {
    const { onApply } = mount();
    await page.getByRole("button", { name: /DishyLink Test/ }).click();
    await button("Delete network").click();

    await expect.element(page.getByText("Required")).toBeInTheDocument();
    expect(onApply).not.toHaveBeenCalled();
  });

  test("does not offer to delete the main network", async () => {
    mount();
    await page.getByRole("button", { name: /StarL X/ }).click();
    await expect.element(page.getByLabelText("Network name")).toBeInTheDocument();
    expect(page.getByRole("button", { name: "Delete network" }).query()).toBeNull();
  });

  test("deletes an added network carrying only the passwords of the networks that stay", async () => {
    const { onApply } = mount();
    await page.getByRole("button", { name: /DishyLink Test/ }).click();
    await page.getByLabelText("Password for StarL X").fill("hunter2hunter2");
    await button("Delete network").click();
    await button("Delete network").click();

    expect(onApply).toHaveBeenCalledWith({
      kind: "networks",
      change: { action: "remove", domain: "lan1" },
      currentPasswords: [{ domain: "lan", ssid: "StarL X", password: "hunter2hunter2" }],
    });
  });

  test("adds a network once it has a name, a password, and every kept network's password", async () => {
    const { onApply } = mount([MAIN]);
    await page.getByText("Add network").click();
    await page.getByLabelText("Network name").fill("Guest room");
    await page.getByLabelText("Password", { exact: true }).fill("guest-pass-1");
    await button("Save").click();
    await expect.element(page.getByText("Required")).toBeInTheDocument();

    await page.getByLabelText("Password for StarL X").fill("hunter2hunter2");
    await button("Save").click();
    await button("Apply").click();

    expect(onApply).toHaveBeenCalledWith({
      kind: "networks",
      change: {
        action: "add",
        ssid: "Guest room",
        splitSsid: null,
        hidden: false,
        mode: "default",
        password: "guest-pass-1",
      },
      currentPasswords: [{ domain: "lan", ssid: "StarL X", password: "hunter2hunter2" }],
    });
  });

  test("keeps the form open with the reason when the save is refused", async () => {
    const { onApply } = mount([MAIN]);
    onApply.mockRejectedValueOnce(new LocalizedError("errors.networksChanged"));
    await page.getByRole("button", { name: /StarL X/ }).click();
    await page.getByLabelText("Network name").fill("Home");
    await page.getByLabelText("Password", { exact: true }).fill("hunter2hunter2");
    await button("Save").click();
    await button("Apply").click();

    await expect
      .element(page.getByText(/The router's networks changed since this form opened/))
      .toBeInTheDocument();
    expect(page.getByLabelText("Network name").query()).not.toBeNull();
  });
});
