// Where to reach the Starlink dish. Its firmware address only works when nothing
// sits between it and this machine; behind another router that forwards port
// 9201, the user names the address instead.

import { DISH_LAN_ADDRESS, DISH_PORT } from "./dishClient";
import { normalizeIpAddress, originFor } from "./ipAddress";

export const DISH_IPV4_ORIGIN = originFor(DISH_LAN_ADDRESS, DISH_PORT);

/**
 * Unlike the router there is no second candidate to fall back to: probing other
 * addresses would aim this app's traffic at boxes that are not the dish.
 */
export function dishOriginFrom(configuredAddress?: string | null): string {
  const configured = configuredAddress ? normalizeIpAddress(configuredAddress) : null;
  return configured ? originFor(configured, DISH_PORT) : DISH_IPV4_ORIGIN;
}

/** The absolute handle URL, for code with no proxy origin to resolve against. */
export function dishHandleUrlFrom(configuredAddress?: string | null): string {
  return `${dishOriginFrom(configuredAddress)}/SpaceX.API.Device.Device/Handle`;
}
