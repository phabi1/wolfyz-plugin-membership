import { __ } from "@wordpress/i18n";
import { TextField } from "../form/field/Fields";
import type { Contact } from "../models/contact";
import { Actions, Button } from "../ui/Button";
import { TEXT_DOMAIN } from "../utils";

export function ContactStep({
  contact,
  onChangeContact,
  onBack,
  onNext,
  canNext,
}: {
  contact: Contact;
  onChangeContact: (field: string, value: any) => void;
  onBack: () => void;
  onNext: () => void;
  canNext: boolean;
}) {
  return (
    <div className="wm-step">
      <h3>{__("Contact Information", TEXT_DOMAIN)}</h3>

      <div className="wm-grid">
        <TextField
          label={__("First Name", TEXT_DOMAIN)}
          required
          value={contact.firstname}
          onChange={(value) => onChangeContact("firstname", value)}
        />
        <TextField
          label={__("Last Name", TEXT_DOMAIN)}
          required
          value={contact.lastname}
          onChange={(value) => onChangeContact("lastname", value)}
        />
        <TextField
          label={__("Email", TEXT_DOMAIN)}
          type="email"
          required
          value={contact.email}
          onChange={(value) => onChangeContact("email", value)}
        />
        <TextField
          label={__("Phone", TEXT_DOMAIN)}
          type="tel"
          required
          value={contact.phone}
          onChange={(value) => onChangeContact("phone", value)}
        />
      </div>

      <TextField
        label={__("Message or special request", TEXT_DOMAIN)}
        multiline
        rows={3}
        value={contact.notes}
        onChange={(value) => onChangeContact("notes", value)}
      />

      <Actions>
        <Button secondary onClick={onBack}>
          {__("Back", TEXT_DOMAIN)}
        </Button>
        <Button onClick={onNext} disabled={!canNext}>
          {__("View Summary", TEXT_DOMAIN)}
        </Button>
      </Actions>
    </div>
  );
}
