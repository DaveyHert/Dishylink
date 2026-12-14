// Which host owns the address the app dials the dish at. A host that cannot
// offer the choice binds nothing, and the settings row does not render.

export interface DishAddress {
  dish: string | null;
  dishDefault: string;
}

/** Why a write did not take. */
export type DishAddressWriteResult =
  | { ok: true; addresses: DishAddress }
  | { ok: false; reason: "invalid" | "denied" | "unsupported" };

export interface DishAddressBinding {
  read: () => Promise<DishAddress>;
  /** A null address clears the setting back to the default. Anything refused
   *  leaves what is stored untouched. */
  write: (address: string | null) => Promise<DishAddressWriteResult>;
}

let binding: DishAddressBinding | null = null;

/** Called once by a host entry point, before the UI renders. */
export function setDishAddressHost(hostBinding: DishAddressBinding): void {
  binding = hostBinding;
}

export function dishAddressHost(): DishAddressBinding | null {
  return binding;
}
