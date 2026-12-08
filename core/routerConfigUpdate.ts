// Router configuration writes that are not about a single client.
//
// The router merges by apply flag, so naming one field changes that field and
// nothing else. Independent fields — nameservers among them — are therefore sent
// on their own, with no read beforehand. The WiFi networks are the exception:
// they travel as one `networks` block, so the current block has to be read and
// handed back nearly intact (see routerNetworks.ts).
//
// Every read and write here rides the cloud gateway rather than the LAN. That is
// what makes these usable on the setups that want them most: a kit in bypass
// mode has no reachable router on the local network at all, and its target comes
// from the account.

import type { WifiNetworkConfigJson } from "./dishClient";
import { LocalizedError } from "./i18n/errors";
import type { TranslationKey } from "./i18n/resources";
import { normalizeIpAddress } from "./ipAddress";
import { buildNetworksWrite, type NetworksUpdate } from "./routerNetworks";

/** The most the router's own app offers: one primary and three backups. */
export const MAX_NAMESERVERS = 4;

/** One `Request` oneof arm, as proto3 JSON renders it: the chosen field present
 *  and the rest absent. */
export interface RouterConfigRequestJson {
  targetId: string;
  wifiSetConfig?: { wifiConfig: Record<string, unknown> };
  factoryReset?: Record<string, never>;
}

/** The writes this builds. Each names one field, so two in flight cannot clobber
 *  each other the way two client-list rewrites would. */
export type RouterConfigUpdate =
  | {
      kind: "customDns";
      /** Empty turns custom DNS off, putting the router back on Starlink's resolvers. */
      nameservers: string[];
    }
  | NetworksUpdate
  | {
      /** Not a config field but the same shape of request: one targeted mutation
       *  over the gateway, whose reply its own effect destroys. Carried here so
       *  it inherits that handling rather than growing a parallel path. */
      kind: "factoryReset";
    }
  | {
      kind: "bypass";
      /** On hands the LAN to a third-party router and takes the Starlink
       *  router's own WiFi down with it, so the machine asking for this is
       *  usually the one that loses its connection. Off is the way back. */
      enabled: boolean;
    }
  | {
      kind: "meshName";
      deviceId: string;
      displayName: string;
    };

/** The addresses as they will be sent, or null when any of them is not an address
 *  the router could forward to. Order is kept: the first is the primary. */
export function normalizeNameservers(nameservers: readonly string[]): string[] | null {
  if (nameservers.length > MAX_NAMESERVERS) return null;
  const normalized: string[] = [];
  for (const candidate of nameservers) {
    const address = normalizeIpAddress(candidate);
    if (!address) return null;
    // A duplicate resolver is not an error worth refusing a save over, but it is
    // not worth sending twice either.
    if (!normalized.includes(address)) normalized.push(address);
  }
  return normalized;
}

type Json = Record<string, unknown>;

export function meshNameRefusal(displayName: string): TranslationKey | null {
  return displayName.trim() === "" ? "errors.meshNameEmpty" : null;
}

export function buildMeshConfigs(
  meshConfigs: Readonly<Record<string, Json>>,
  deviceId: string,
  displayName: string,
): Record<string, Json> {
  if (!(deviceId in meshConfigs)) throw new Error("router does not know this mesh node");
  const rebuilt: Record<string, Json> = {};
  for (const [id, node] of Object.entries(meshConfigs)) {
    // incarnation is router-assigned; echoing it back can make the firmware
    // discard the write, as a stale bssid does in the networks block.
    const { incarnation: _incarnation, ...kept } = node;
    rebuilt[id] = id === deviceId ? { ...kept, displayName } : kept;
  }
  return rebuilt;
}

/** The bit of DishClient this needs, named structurally so any codec can serve
 *  it rather than the client alone. */
interface RouterCodec {
  encodeRequest(requestJson: object): Uint8Array;
  decodeResponse(responseBytes: Uint8Array): {
    wifiGetConfig?: { wifiConfig?: { networks?: unknown[] } };
  };
}

/**
 * The router's whole WiFi configuration, over the caller's gateway.
 *
 * The same block the LAN serves — SSIDs, mesh nodes, saved device names — for a
 * router the local network cannot reach. Null when the reply carries none.
 */
export async function readRouterWifiConfig(
  codec: RouterCodec,
  targetId: string,
  callGateway: (requestBytes: Uint8Array) => Promise<Uint8Array>,
): Promise<WifiNetworkConfigJson | null> {
  const reply = codec.decodeResponse(
    await callGateway(codec.encodeRequest({ targetId, wifiGetConfig: {} })),
  );
  // The codec is described loosely on purpose — only the write path here reads
  // into the reply — so the shape is named once, at this boundary.
  return (reply.wifiGetConfig?.wifiConfig as WifiNetworkConfigJson | undefined) ?? null;
}

export interface RouterConfigContext {
  networks?: Json[];
  meshConfigs?: Record<string, Json>;
}

export async function readRouterConfigContext(
  update: RouterConfigUpdate,
  codec: RouterCodec,
  targetId: string,
  callGateway: (requestBytes: Uint8Array) => Promise<Uint8Array>,
): Promise<RouterConfigContext> {
  if (update.kind === "networks") {
    const config = await readRouterWifiConfig(codec, targetId, callGateway);
    return { networks: (config?.networks as Json[] | undefined) ?? [] };
  }
  if (update.kind === "meshName") {
    const config = await readRouterWifiConfig(codec, targetId, callGateway);
    return { meshConfigs: (config?.meshConfigs as Record<string, Json> | undefined) ?? {} };
  }
  return {};
}

export function buildRouterConfigRequest(
  targetId: string,
  update: RouterConfigUpdate,
  context: RouterConfigContext = {},
): RouterConfigRequestJson {
  if (!targetId.startsWith("Router-")) throw new Error("invalid router target id");
  if (update.kind === "networks") {
    return {
      targetId,
      wifiSetConfig: {
        wifiConfig: {
          networks: buildNetworksWrite(context.networks ?? [], update),
          applyNetworks: true,
        },
      },
    };
  }
  if (update.kind === "meshName") {
    const refusal = meshNameRefusal(update.displayName);
    if (refusal) throw new LocalizedError(refusal);
    return {
      targetId,
      wifiSetConfig: {
        wifiConfig: {
          meshConfigs: buildMeshConfigs(
            context.meshConfigs ?? {},
            update.deviceId,
            update.displayName.trim(),
          ),
          applyMeshConfigs: true,
        },
      },
    };
  }
  if (update.kind === "bypass") {
    return {
      targetId,
      wifiSetConfig: { wifiConfig: { bypassMode: update.enabled, applyBypassMode: true } },
    };
  }
  // FactoryResetRequest carries no fields.
  if (update.kind === "factoryReset") return { targetId, factoryReset: {} };
  const nameservers = normalizeNameservers(update.nameservers);
  if (!nameservers) throw new Error("invalid DNS server address");
  return {
    targetId,
    wifiSetConfig: { wifiConfig: { nameservers, applyNameservers: true } },
  };
}
