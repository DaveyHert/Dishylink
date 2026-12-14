import { dishAddressHost, type DishAddress } from "../../lib/dishAddressHost";
import { AddressRow, type AddressRowCopy } from "./AddressRow";

const COPY: AddressRowCopy = {
  title: "dishAddress.title",
  tip: "dishAddress.tip",
  defaultIs: "dishAddress.defaultIs",
  refused: {
    invalid: "dishAddress.refusedInvalid",
    denied: "dishAddress.refusedDenied",
    unsupported: "dishAddress.refusedUnsupported",
  },
};

export function DishAddressRow({
  addresses,
  onChanged,
}: {
  addresses: DishAddress;
  onChanged: (next: DishAddress) => void;
}) {
  return (
    <AddressRow
      stored={addresses.dish}
      fallback={addresses.dishDefault}
      copy={COPY}
      save={async (address) => {
        const host = dishAddressHost();
        if (!host) return { ok: false, reason: "unsupported" };
        const result = await host.write(address);
        if (!result.ok) return result;
        onChanged(result.addresses);
        return { ok: true };
      }}
    />
  );
}
