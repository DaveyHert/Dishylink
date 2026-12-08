// Editing, adding and removing the router's WiFi networks.
//
// Every network lives in one `networks` block, and a write replaces the whole
// block. The router reports each passphrase as a row of dots and stores that
// string literally if it is sent back, and it discards the whole write if a
// passphrase is left out. So every write must carry the real passphrase of every
// network it keeps, supplied by the user. Each one is bound to the network and
// name it was typed for, never to a position in the list, so a list that changed
// after the form was filled is refused rather than given the wrong passwords.
//
// Shapes verified on hardware (2026-12-07): a network added by the official app
// is a new entry with the next free subnet, a `lanN` domain, its VLAN 100 above
// the highest in use, one service set per band and WPA2. A split network gives
// the 2.4 GHz set its own SSID; a hidden one sets `hidden` on every set; Guest
// mode is `guest` on the network and Auto is `disableWhenOffline`. Writes are
// sent with `bssid`/`ifaceName` stripped: carrying them makes the firmware
// discard the whole message silently.

import type { WifiLanNetworkJson } from "./dishClient";
import { LocalizedError } from "./i18n/errors";
import type { TranslationKey } from "./i18n/resources";

/** The subnets the official app offers, in its order. Nothing else is sent: a
 *  value the firmware half-applies leaves the network unreachable from the
 *  machine that asked for it, and there is no safe way to probe for the limit. */
export const SUBNET_PRESETS = [
  "192.168.1.1/24",
  "192.168.2.1/24",
  "192.168.3.1/24",
  "192.168.4.1/24",
  "10.0.0.1/16",
  "10.1.0.1/16",
  "10.2.0.1/16",
  "10.3.0.1/16",
] as const;

export type SubnetPreset = (typeof SUBNET_PRESETS)[number];

export function isSubnetPreset(value: string): value is SubnetPreset {
  return (SUBNET_PRESETS as readonly string[]).includes(value);
}

/** The router's address once `subnet` applies, which the app has to follow. */
export function routerAddressForSubnet(subnet: string): string {
  return subnet.split("/")[0];
}

/** WPA2-PSK's own bounds. */
export const MIN_PASSPHRASE = 8;
export const MAX_PASSPHRASE = 63;
/** An SSID is at most 32 bytes on the air, not 32 characters. */
export const MAX_SSID_BYTES = 32;

/** The official app's Network mode, in its order. */
export const NETWORK_MODES = ["default", "guest", "auto"] as const;
export type NetworkMode = (typeof NETWORK_MODES)[number];

const SPLIT_BAND = "RF_2GHZ";
const MASK_CHARACTER = "•";

/** The auth blocks whose `password` is the WiFi passphrase. `authRadius` also
 *  has a `password`, but it is the credential for an external authentication
 *  server, and a WiFi passphrase written there would break that login. */
const PASSPHRASE_AUTH_KEYS = ["authWpa2", "authWpa3", "authWpa2Wpa3"] as const;

/** Set on networks the official app does not create. Their shapes have not been
 *  read from a router, so such a network is re-sent untouched and not offered for
 *  editing. */
const UNVERIFIED_NETWORK_FLAGS = [
  "clientIsolation",
  "captivePortal",
  "sandboxEnabled",
  "landing",
  "internal",
] as const;

type Json = Record<string, unknown>;

/** What the official app lets someone choose for a network. */
export interface NetworkOptions {
  ssid: string;
  /** The 2.4 GHz band's own name when the network is split, null when it is not. */
  splitSsid: string | null;
  hidden: boolean;
  mode: NetworkMode;
}

/** A network's current passphrase, bound to the name the network had when it was typed. */
export interface NetworkPassword {
  domain: string;
  ssid: string;
  password: string;
}

export type NetworkChange =
  | (NetworkOptions & {
      action: "edit";
      domain: string;
      /** Always sent, current or new: the router reports the stored one masked. */
      password: string;
      /** Omitted to keep the current subnet, which need not be a preset. */
      subnet?: string;
    })
  | (NetworkOptions & { action: "add"; password: string })
  | { action: "remove"; domain: string };

export interface NetworksUpdate {
  kind: "networks";
  change: NetworkChange;
  currentPasswords: NetworkPassword[];
}

/** A network as the settings panel lists it. */
export interface NetworkSummary extends NetworkOptions {
  domain: string;
  subnet: string | null;
  bands: string[];
  /** The first network carries the router's own address and cannot be removed. */
  main: boolean;
  /** False for a shape this module does not yet know how to change safely. */
  editable: boolean;
  secured: boolean;
}

export function ssidRefusal(ssid: string): TranslationKey | null {
  const trimmed = ssid.trim();
  if (trimmed === "") return "errors.networkNameEmpty";
  if (new TextEncoder().encode(trimmed).length > MAX_SSID_BYTES) return "errors.networkNameTooLong";
  return null;
}

/** The 2.4 GHz name of a split network, which must differ from the main one. */
export function splitSsidRefusal(ssid: string, splitSsid: string | null): TranslationKey | null {
  if (splitSsid === null) return null;
  return (
    ssidRefusal(splitSsid) ??
    (splitSsid.trim() === ssid.trim() ? "errors.networkSplitNameSame" : null)
  );
}

/** A passphrase being set now. Printable ASCII only: WPA2 defines the passphrase
 *  over that range, and it is also what keeps the mask from being sent. */
export function newPasswordRefusal(password: string): TranslationKey | null {
  if (password.length < MIN_PASSPHRASE || password.length > MAX_PASSPHRASE)
    return "errors.networkPasswordLength";
  if (!/^[\x20-\x7e]+$/.test(password)) return "errors.networkPasswordCharacters";
  return null;
}

/** A passphrase already on the router, re-entered so the write can keep it.
 *  Only what would certainly break the network is refused: a network set up
 *  elsewhere may hold characters this app would not let someone choose. */
export function currentPasswordRefusal(password: string): TranslationKey | null {
  if (password.length < MIN_PASSPHRASE || password.length > MAX_PASSPHRASE)
    return "errors.networkPasswordLength";
  if (password.includes(MASK_CHARACTER)) return "errors.networkPasswordMasked";
  return null;
}

function serviceSets(network: Json | WifiLanNetworkJson): Json[] {
  return ((network as Json).basicServiceSets as Json[] | undefined) ?? [];
}

function passphraseKeyOf(set: Json): (typeof PASSPHRASE_AUTH_KEYS)[number] | null {
  for (const key of PASSPHRASE_AUTH_KEYS) {
    const auth = set[key] as Json | undefined;
    if (auth && "password" in auth) return key;
  }
  return null;
}

function distinctSsids(network: Json | WifiLanNetworkJson): string[] {
  return [...new Set(serviceSets(network).map((set) => String(set.ssid ?? "")))];
}

function domainOf(network: Json | WifiLanNetworkJson): string | null {
  const domain = (network as Json).domain;
  return typeof domain === "string" && domain !== "" ? domain : null;
}

/** The name every band but 2.4 GHz carries, which is the network's name. */
function mainSsidOf(network: Json | WifiLanNetworkJson): string {
  const sets = serviceSets(network);
  const main = sets.find((set) => set.band !== SPLIT_BAND) ?? sets[0];
  return String(main?.ssid ?? "");
}

function splitSsidOf(network: Json | WifiLanNetworkJson): string | null {
  const split = serviceSets(network).find((set) => set.band === SPLIT_BAND);
  const name = split ? String(split.ssid ?? "") : null;
  return name !== null && name !== mainSsidOf(network) ? name : null;
}

/** Null when the bands disagree in a way the official app never writes. */
function hiddenOf(network: Json | WifiLanNetworkJson): boolean | null {
  const values = new Set(serviceSets(network).map((set) => Boolean(set.hidden)));
  return values.size === 1 ? [...values][0] : null;
}

function modeOf(network: Json | WifiLanNetworkJson): NetworkMode | null {
  const guest = Boolean((network as Json).guest);
  const auto = Boolean((network as Json).disableWhenOffline);
  if (guest && auto) return null;
  return guest ? "guest" : auto ? "auto" : "default";
}

function isEditable(network: Json | WifiLanNetworkJson): boolean {
  if (domainOf(network) === null) return false;
  if (UNVERIFIED_NETWORK_FLAGS.some((flag) => Boolean((network as Json)[flag]))) return false;
  const sets = serviceSets(network);
  if (sets.length === 0 || !sets.every((set) => passphraseKeyOf(set) !== null)) return false;
  const main = mainSsidOf(network);
  const split = splitSsidOf(network);
  const namesFollowSplit = sets.every(
    (set) => set.ssid === (set.band === SPLIT_BAND && split !== null ? split : main),
  );
  return namesFollowSplit && hiddenOf(network) !== null && modeOf(network) !== null;
}

export function summarizeNetworks(
  networks: readonly WifiLanNetworkJson[] | undefined,
): NetworkSummary[] {
  return (networks ?? []).flatMap((network, index) => {
    const domain = domainOf(network);
    if (domain === null) return [];
    const sets = serviceSets(network);
    return [
      {
        domain,
        ssid: mainSsidOf(network),
        splitSsid: splitSsidOf(network),
        hidden: hiddenOf(network) ?? false,
        mode: modeOf(network) ?? "default",
        subnet: typeof network.ipv4 === "string" ? network.ipv4 : null,
        bands: [...new Set(sets.map((set) => String(set.band ?? "")).filter(Boolean))],
        main: index === 0,
        editable: isEditable(network),
        secured: sets.some((set) => passphraseKeyOf(set) !== null),
      },
    ];
  });
}

/** Whether the given network may leave Default mode: only while another network stays Default. */
export function modeChangeAllowed(
  networks: readonly WifiLanNetworkJson[] | undefined,
  domain: string | null,
): boolean {
  return summarizeNetworks(networks).some(
    (network) => network.domain !== domain && network.mode === "default",
  );
}

/** The networks whose current passphrase a change has to carry, by name. */
export function passwordsNeeded(
  networks: readonly WifiLanNetworkJson[] | undefined,
  change: NetworkChange,
): { domain: string; ssid: string }[] {
  return (networks ?? []).flatMap((network) => {
    const domain = domainOf(network);
    if (domain === null) return [];
    if (change.action !== "add" && change.domain === domain) return [];
    if (!serviceSets(network).some((set) => passphraseKeyOf(set) !== null)) return [];
    return [{ domain, ssid: mainSsidOf(network) }];
  });
}

/** Subnets the given network may move to: every preset no other network holds. */
export function subnetsAvailableTo(
  networks: readonly (Json | WifiLanNetworkJson)[] | undefined,
  domain: string | null,
): SubnetPreset[] {
  const taken = new Set(
    (networks ?? [])
      .filter((network) => domainOf(network) !== domain)
      .map((network) => (network as Json).ipv4),
  );
  return SUBNET_PRESETS.filter((preset) => !taken.has(preset));
}

function optionsRefusal(change: Partial<NetworkOptions>): TranslationKey | null {
  if (
    typeof change.ssid !== "string" ||
    (change.splitSsid !== null && typeof change.splitSsid !== "string") ||
    typeof change.hidden !== "boolean" ||
    !(NETWORK_MODES as readonly unknown[]).includes(change.mode)
  )
    return "errors.networksRequestInvalid";
  return ssidRefusal(change.ssid) ?? splitSsidRefusal(change.ssid, change.splitSsid);
}

/** Why an update cannot be sent, judged on its own before the router is asked. */
export function networksUpdateRefusal(update: NetworksUpdate): TranslationKey | null {
  const { change, currentPasswords } = update;
  if (!Array.isArray(currentPasswords)) return "errors.networksRequestInvalid";
  for (const entry of currentPasswords) {
    if (
      typeof entry?.domain !== "string" ||
      typeof entry.ssid !== "string" ||
      typeof entry.password !== "string"
    )
      return "errors.networksRequestInvalid";
    const refusal = currentPasswordRefusal(entry.password);
    if (refusal) return refusal;
  }
  if (change?.action === "remove")
    return typeof change.domain === "string" ? null : "errors.networksRequestInvalid";
  if (change?.action !== "add" && change?.action !== "edit") return "errors.networksRequestInvalid";
  if (typeof change.password !== "string") return "errors.networksRequestInvalid";
  if (change.action === "edit") {
    if (
      typeof change.domain !== "string" ||
      (change.subnet !== undefined && typeof change.subnet !== "string")
    )
      return "errors.networksRequestInvalid";
    if (change.subnet !== undefined && !isSubnetPreset(change.subnet))
      return "errors.networkSubnetUnsupported";
  }
  return optionsRefusal(change) ?? newPasswordRefusal(change.password);
}

function refuse(key: TranslationKey, vars?: Record<string, string>): never {
  throw new LocalizedError(key, vars);
}

function applyOptions(network: Json, options: NetworkOptions): Json {
  const { guest: _guest, disableWhenOffline: _disableWhenOffline, ...rest } = network;
  return {
    ...rest,
    ...(options.mode === "guest" ? { guest: true } : {}),
    ...(options.mode === "auto" ? { disableWhenOffline: true } : {}),
    basicServiceSets: serviceSets(network).map((set) => {
      const { hidden: _hidden, ...kept } = set;
      const split = set.band === SPLIT_BAND && options.splitSsid !== null;
      return {
        ...kept,
        ssid: (split ? options.splitSsid! : options.ssid).trim(),
        ...(options.hidden ? { hidden: true } : {}),
      };
    }),
  };
}

function withPassword(network: Json, password: string | undefined): Json {
  return {
    ...network,
    basicServiceSets: serviceSets(network).map((set) => {
      const { bssid: _bssid, ifaceName: _ifaceName, ...kept } = set;
      const key = passphraseKeyOf(set);
      if (key === null) return kept;
      if (password === undefined)
        refuse("errors.networkPasswordMissing", { ssid: mainSsidOf(network) });
      return { ...kept, [key]: { ...(set[key] as Json), password } };
    }),
  };
}

function nextDomain(networks: readonly Json[]): string {
  const used = new Set(networks.map(domainOf));
  let index = 1;
  while (used.has(`lan${index}`)) index += 1;
  return `lan${index}`;
}

function nextVlan(networks: readonly Json[]): number {
  const vlans = networks.map((network) => Number(network.vlan)).filter(Number.isFinite);
  return Math.max(100, ...vlans) + 100;
}

/**
 * The `networks` block to send, built from what the router reports right now.
 * Throws a LocalizedError naming the reason whenever the result could leave a
 * network on a password nobody typed.
 */
export function buildNetworksWrite(networks: readonly Json[], update: NetworksUpdate): Json[] {
  const refusal = networksUpdateRefusal(update);
  if (refusal) refuse(refusal);
  if (networks.length === 0) refuse("errors.routerNoNetworks");

  const domains = networks.map(domainOf);
  if (domains.some((domain) => domain === null) || new Set(domains).size !== domains.length)
    refuse("errors.networksUnrecognized");

  const { change, currentPasswords } = update;
  for (const entry of currentPasswords) {
    const network = networks.find((candidate) => domainOf(candidate) === entry.domain);
    if (!network || mainSsidOf(network) !== entry.ssid) refuse("errors.networksChanged");
  }
  const currentPassword = (domain: string) =>
    currentPasswords.find((entry) => entry.domain === domain)?.password;

  const target =
    change.action === "add"
      ? null
      : (networks.find((network) => domainOf(network) === change.domain) ??
        refuse("errors.networksChanged"));

  if (change.action === "remove" && target === networks[0]) refuse("errors.networkMainRemoval");
  if (change.action !== "remove") {
    const otherSsids = new Set(
      networks.filter((network) => network !== target).flatMap(distinctSsids),
    );
    const names = [change.ssid, change.splitSsid].filter((name) => name !== null);
    if (names.some((name) => otherSsids.has(name.trim()))) refuse("errors.networkNameTaken");
  }
  if (change.action === "edit") {
    if (!isEditable(target!)) refuse("errors.networkNotEditable");
    const taken = networks.filter((network) => network !== target).map((network) => network.ipv4);
    if (change.subnet !== undefined && taken.includes(change.subnet))
      refuse("errors.networkSubnetTaken");
  }

  const kept = networks.filter((network) => !(change.action === "remove" && network === target));
  const rebuilt = kept.map((network) => {
    if (change.action === "edit" && network === target) {
      const moved = change.subnet === undefined ? network : { ...network, ipv4: change.subnet };
      return withPassword(applyOptions(moved, change), change.password);
    }
    return withPassword(network, currentPassword(domainOf(network)!));
  });

  if (change.action === "add") {
    const subnet = subnetsAvailableTo(networks, null)[0];
    if (!subnet) refuse("errors.networkNoFreeSubnet");
    const bands = [
      ...new Set(
        serviceSets(networks[0])
          .map((set) => String(set.band ?? ""))
          .filter(Boolean),
      ),
    ];
    if (bands.length === 0) refuse("errors.networksUnrecognized");
    const added: Json = {
      ipv4: subnet,
      domain: nextDomain(networks),
      vlan: nextVlan(networks),
      dhcpv4Start: 20,
      dhcpv4End: 254,
      dhcpv4LeaseDurationS: 3600,
      basicServiceSets: bands.map((band) => ({ band, authWpa2: { password: "" } })),
    };
    rebuilt.push(withPassword(applyOptions(added, change), change.password));
  }

  // The official app requires at least one Default network on every router.
  if (!rebuilt.some((network) => modeOf(network) === "default"))
    refuse("errors.networkNeedsDefault");

  // The last line of defence: any secret the router reported masked that this
  // module did not know to replace would otherwise be written as the mask.
  if (JSON.stringify(rebuilt).includes(MASK_CHARACTER)) refuse("errors.networkPasswordMasked");
  return rebuilt;
}

/**
 * Whether the networks the router now reports show `change`.
 *
 * The router accepts writes it then discards, so a reply proves nothing; only a
 * read afterwards does. A password can never be confirmed this way, because it
 * always reads back masked.
 */
export function networkChangeVisible(
  change: NetworkChange,
  networks: readonly WifiLanNetworkJson[] | undefined,
): boolean {
  const reported = summarizeNetworks(networks);
  if (change.action === "remove")
    return !reported.some((network) => network.domain === change.domain);
  const target =
    change.action === "add"
      ? reported.find((network) => network.ssid === change.ssid.trim())
      : reported.find((network) => network.domain === change.domain);
  if (!target) return false;
  return (
    target.ssid === change.ssid.trim() &&
    target.splitSsid === (change.splitSsid?.trim() ?? null) &&
    target.hidden === change.hidden &&
    target.mode === change.mode &&
    (change.action === "add" || change.subnet === undefined || target.subnet === change.subnet)
  );
}
