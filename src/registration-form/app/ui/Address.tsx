import type { Address as AddressModel } from "../models/address";

export function Address({ value }: { value: Partial<AddressModel> }) {
  return (
    <>
      {[value.line1, value.line2, value.zipcode, value.city, value.country]
        .filter(Boolean)
        .join(", ")}
    </>
  );
}
