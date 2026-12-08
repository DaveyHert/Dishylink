import { cloudRequest, type CloudRequest, type CloudReply } from "./cloudHost";
import { AccountRequiredError } from "./routerClientUpdate";
import { LocalizedError } from "@core/i18n/errors";
import type { TranslationKey } from "@core/i18n/resources";
import type { RouterConfigUpdate } from "@core/routerConfigUpdate";

export { AccountRequiredError };

/** Starlink holds no session to the router, so it could not pass the change on.
 *  The request was fine and nothing was applied: only time changes the answer. */
export class DeviceUnreachableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DeviceUnreachableError";
  }
}

/** Send a router config change through Starlink cloud. There is no LAN path for
 *  this: the router answers PERMISSION_DENIED to a local set_config, and the
 *  cloud gateway reaches a bypassed router the local network cannot see at all. */
export async function applyRouterConfigUpdate(
  update: RouterConfigUpdate,
  request: (request: CloudRequest) => Promise<CloudReply> = cloudRequest,
): Promise<void> {
  const reply = await request({ path: "/cloud/router-config", method: "POST", body: update });
  if (reply.status === 200) return;
  const message = (reply.body as { message?: string })?.message ?? `HTTP ${reply.status}`;
  if (reply.status === 428) throw new AccountRequiredError(message);
  // Only the far end can refuse, and on a timeout it never spoke. The body
  // already words that case, so it stands on its own.
  if (reply.status === 504) throw new Error(message);
  if ((reply.body as { deviceUnreachable?: boolean })?.deviceUnreachable)
    throw new DeviceUnreachableError("errors.routerUnreachableViaCloud");
  const refusal = reply.body as { key?: TranslationKey; vars?: Record<string, string | number> };
  if (refusal?.key) throw new LocalizedError(refusal.key, refusal.vars);
  throw new LocalizedError("errors.cloudCouldNotApply", { message });
}

export async function setMeshNodeName(deviceId: string, displayName: string): Promise<void> {
  await applyRouterConfigUpdate({ kind: "meshName", deviceId, displayName });
}
