// Where a dev run keeps the dish's address, for the same reason as
// devRouterAddress: Vite and the historian are separate processes.
//
// Read per call: it is edited while both processes are up.

import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { normalizeIpAddress } from "../core/ipAddress.ts";

export const DEV_DISH_ADDRESS_FILE = resolve(".dish-address");

export function readDevDishAddress(): string | null {
  try {
    return existsSync(DEV_DISH_ADDRESS_FILE)
      ? normalizeIpAddress(readFileSync(DEV_DISH_ADDRESS_FILE, "utf8"))
      : null;
  } catch {
    return null;
  }
}
