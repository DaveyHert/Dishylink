import { useState } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render } from "vitest-browser-react";
import { page } from "vitest/browser";
import type { WifiNetworkConfigJson } from "@core/dishClient";
import { CONTENT_FILTER_SERVERS } from "@core/contentFilter";
import { ContentFilterSection } from "./ContentFilterSection";
import { SettingsDialog } from "./SettingsDialog";

afterEach(cleanup);

type Props = React.ComponentProps<typeof ContentFilterSection>;

function mount(nameservers: readonly string[], overrides: Partial<Props> = {}) {
  const onSave = vi.fn<Props["onSave"]>().mockResolvedValue(undefined);
  let report: (config: WifiNetworkConfigJson) => void = () => {};
  function Holder() {
    const [config, setConfig] = useState<WifiNetworkConfigJson>({ nameservers: [...nameservers] });
    report = setConfig;
    return (
      <SettingsDialog onClose={() => {}}>
        <ContentFilterSection config={config} disabled={false} onSave={onSave} {...overrides} />
      </SettingsDialog>
    );
  }
  render(<Holder />);
  return { onSave, report: (next: readonly string[]) => report({ nameservers: [...next] }) };
}

const row = () => page.getByRole("button", { name: /^Content filtering/ });
const option = (name: RegExp) => page.getByRole("radio", { name });
const saveButton = () => page.getByRole("button", { name: "Save" });

const OFF = /^No filtering/;
const MALWARE = /^Malware Filter known malicious/;
const MALWARE_AND_ADULT = /^Malware and adult content/;

async function saveFilter(name: RegExp) {
  await row().click();
  await option(name).click();
  await saveButton().click();
}

test("the row names the filter the router is on, and its page has it picked", async () => {
  mount(CONTENT_FILTER_SERVERS.malwareAndAdult);
  await expect.element(row()).toHaveTextContent("Malware and adult content");
  await row().click();
  await expect.element(option(MALWARE_AND_ADULT)).toBeChecked();
  await expect.element(saveButton()).toBeDisabled();
});

test("changes nothing until it is saved", async () => {
  const { onSave } = mount([]);
  await row().click();
  await option(MALWARE).click();
  await page.getByRole("button", { name: "Back" }).click();
  await expect.element(row()).toHaveTextContent("No filtering");
  expect(onSave).not.toHaveBeenCalled();
});

test("saves the filter's servers and goes back to the row", async () => {
  const { onSave } = mount([]);
  await saveFilter(MALWARE);
  expect(onSave).toHaveBeenCalledExactlyOnceWith([...CONTENT_FILTER_SERVERS.malware]);
  await expect.element(option(MALWARE)).not.toBeInTheDocument();
  await expect.element(row()).toHaveTextContent("Malware");
});

test("turning it off gives the router back its own servers", async () => {
  const { onSave } = mount(CONTENT_FILTER_SERVERS.malware);
  await saveFilter(OFF);
  expect(onSave).toHaveBeenCalledExactlyOnceWith([]);
});

test("says that a filter replaces someone's own servers", async () => {
  const { onSave } = mount(["9.9.9.9"]);
  await expect.element(row()).toHaveTextContent("Custom DNS");

  await row().click();
  await expect.element(saveButton()).toBeDisabled();
  await option(MALWARE).click();
  await expect.element(page.getByText("This replaces your custom DNS servers.")).toBeVisible();
  expect(onSave).not.toHaveBeenCalled();

  await saveButton().click();
  expect(onSave).toHaveBeenCalledExactlyOnceWith([...CONTENT_FILTER_SERVERS.malware]);
});

test("goes back to what the router says when it discards the change", async () => {
  const { report } = mount([]);
  await saveFilter(MALWARE);
  await expect.element(row()).toHaveTextContent("Malware");
  report([]);
  await expect.element(row()).toHaveTextContent("No filtering");
});

test("stays open and says why when the save fails", async () => {
  mount([], { onSave: vi.fn().mockRejectedValue(new Error("The router did not answer")) });
  await saveFilter(MALWARE);
  await expect.element(page.getByText("The router did not answer")).toBeVisible();
  await expect.element(option(MALWARE)).toBeChecked();
});

test("cannot be used without a connected account", async () => {
  mount([], { disabled: true });
  await expect.element(row()).toBeDisabled();
});
