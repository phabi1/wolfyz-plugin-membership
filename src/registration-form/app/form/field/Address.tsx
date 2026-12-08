import { __ } from "@wordpress/i18n";
import type { Address } from "../../models/address";
import { TEXT_DOMAIN } from "../../utils";

/** Same layout as the address field of the event registration form. */
export function AddressField({
  address,
  onChange,
  required,
}: {
  address: Partial<Address>;
  onChange: (address: Partial<Address>) => void;
  required?: boolean;
}) {
  const handleChange = (field: keyof Address, value: string) =>
    onChange({ ...address, [field]: value });

  return (
    <div className="field-wrapper">
      <div className="field-label">
        {__("Address", TEXT_DOMAIN)}
        {required && <span className="required">*</span>}
      </div>
      <div className="address-field">
        <input
          type="text"
          className="text-field"
          placeholder={__("Line 1", TEXT_DOMAIN)}
          aria-label={__("Line 1", TEXT_DOMAIN)}
          value={address.line1 || ""}
          onChange={(event) => handleChange("line1", event.target.value)}
        />
        <input
          type="text"
          className="text-field"
          placeholder={__("Line 2", TEXT_DOMAIN)}
          aria-label={__("Line 2", TEXT_DOMAIN)}
          value={address.line2 || ""}
          onChange={(event) => handleChange("line2", event.target.value)}
        />
        <div className="address-field-row">
          <input
            type="text"
            className="text-field"
            placeholder={__("Postal Code", TEXT_DOMAIN)}
            aria-label={__("Postal Code", TEXT_DOMAIN)}
            value={address.zipcode || ""}
            onChange={(event) => handleChange("zipcode", event.target.value)}
          />
          <input
            type="text"
            className="text-field"
            placeholder={__("City", TEXT_DOMAIN)}
            aria-label={__("City", TEXT_DOMAIN)}
            value={address.city || ""}
            onChange={(event) => handleChange("city", event.target.value)}
          />
          <input
            type="text"
            className="text-field"
            placeholder={__("Country", TEXT_DOMAIN)}
            aria-label={__("Country", TEXT_DOMAIN)}
            value={address.country || ""}
            onChange={(event) => handleChange("country", event.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
