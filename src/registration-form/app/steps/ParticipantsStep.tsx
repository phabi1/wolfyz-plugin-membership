import { __ } from "@wordpress/i18n";
import { AddressField } from "../form/field/Address";
import { CheckboxField, SelectField, TextField } from "../form/field/Fields";
import { LessonSelect } from "../form/field/LessonSelect";
import { UploadField } from "../form/field/Upload";
import { isParticipantMinor } from "../helpers";
import type { Lesson } from "../models/lesson";
import type { Participant } from "../models/participant";
import { Actions, Button } from "../ui/Button";
import { TEXT_DOMAIN } from "../utils";

export function ParticipantsStep({
  participants,
  lessons,
  selectedParticipantIndex,
  onChangeParticipant,
  onAddParticipant,
  onRemoveParticipant,
  onSelectParticipant,
  onNext,
  canNext,
  campaignId,
}: {
  campaignId: string;
  participants: Participant[];
  lessons: Lesson[];
  selectedParticipantIndex: number;
  onChangeParticipant: (index: number, field: string, value: any) => void;
  onAddParticipant: () => void;
  onRemoveParticipant: (index: number) => void;
  onSelectParticipant: (index: number) => void;
  onNext: () => void;
  canNext: boolean;
}) {
  const presignUrl = `/wp-json/wolf-memberships/v1/campaigns/${campaignId}/upload-file`;
  const index = participants[selectedParticipantIndex] ? selectedParticipantIndex : 0;
  const participant = participants[index];
  const change = (field: string, value: any) => onChangeParticipant(index, field, value);

  return (
    <div className="wm-step">
      <h3>{__("Register one or more participants", TEXT_DOMAIN)}</h3>

      {participants.length > 1 && (
        <div className="wm-participant-tabs" role="tablist">
          {participants.map((item, itemIndex) => (
            <button
              key={itemIndex}
              type="button"
              role="tab"
              aria-selected={itemIndex === index}
              className={`wm-participant-tab${itemIndex === index ? " is-active" : ""}`}
              onClick={() => onSelectParticipant(itemIndex)}
            >
              {__("Participant", TEXT_DOMAIN)} {itemIndex + 1}
              {item.firstname || item.lastname
                ? ` · ${item.firstname} ${item.lastname}`.trimEnd()
                : ""}
            </button>
          ))}
        </div>
      )}

      {participant && (
        <article className="ui-card participant-card">
          <header className="participant-card-header">
            <h4>
              {__("Participant", TEXT_DOMAIN)} {index + 1}
            </h4>
            {participants.length > 1 && (
              <button
                type="button"
                className="wm-link-button"
                onClick={() => onRemoveParticipant(index)}
              >
                {__("Remove participant", TEXT_DOMAIN)}
              </button>
            )}
          </header>

          <div className="wm-grid">
            <TextField
              label={__("First Name", TEXT_DOMAIN)}
              required
              value={participant.firstname}
              onChange={(value) => change("firstname", value)}
            />
            <TextField
              label={__("Last Name", TEXT_DOMAIN)}
              required
              value={participant.lastname}
              onChange={(value) => change("lastname", value)}
            />
            <TextField
              label={__("Birthdate", TEXT_DOMAIN)}
              type="date"
              required
              value={participant.birthdate}
              onChange={(value) => change("birthdate", value)}
            />
            <SelectField
              label={__("Gender", TEXT_DOMAIN)}
              required
              value={participant.gender}
              onChange={(value) => change("gender", value)}
              options={[
                { value: "male", label: __("Male", TEXT_DOMAIN) },
                { value: "female", label: __("Female", TEXT_DOMAIN) },
              ]}
            />
            <TextField
              label={__("Nationality", TEXT_DOMAIN)}
              required
              value={participant.nationality}
              onChange={(value) => change("nationality", value)}
            />
          </div>

          <AddressField
            required
            address={participant.address || {}}
            onChange={(address) => change("address", { ...(participant.address || {}), ...address })}
          />

          {isParticipantMinor(participant.birthdate) && (
            <section className="wm-section">
              <h4>{__("Minor Information", TEXT_DOMAIN)}</h4>
              {(
                [
                  { key: "tutor1", label: __("Guardian 1", TEXT_DOMAIN) },
                  { key: "tutor2", label: __("Guardian 2", TEXT_DOMAIN) },
                ] as const
              ).map(({ key, label }) => (
                <fieldset key={key} className="wm-fieldset">
                  <legend>{label}</legend>
                  <div className="wm-grid">
                    {(
                      [
                        ["firstname", __("First Name", TEXT_DOMAIN), "text"],
                        ["lastname", __("Last Name", TEXT_DOMAIN), "text"],
                        ["email", __("Email", TEXT_DOMAIN), "email"],
                        ["phone", __("Phone", TEXT_DOMAIN), "tel"],
                      ] as const
                    ).map(([field, fieldLabel, type]) => (
                      <TextField
                        key={field}
                        label={fieldLabel}
                        type={type}
                        required
                        value={participant[key]?.[field]}
                        onChange={(value) =>
                          change(key, { ...(participant[key] || {}), [field]: value })
                        }
                      />
                    ))}
                  </div>
                </fieldset>
              ))}
              <CheckboxField
                label={__("I give permission for my child to leave at the end of the class.", TEXT_DOMAIN)}
                checked={participant.agree_exit}
                onChange={(checked) => change("agree_exit", checked)}
              />
            </section>
          )}

          <section className="wm-section">
            <h4>{__("License Information", TEXT_DOMAIN)}</h4>
            <SelectField
              label={__("License Type", TEXT_DOMAIN)}
              required
              value={participant.license_type || "hobby"}
              onChange={(value) => change("license_type", value || "hobby")}
              options={[
                { value: "hobby", label: __("Hobby License", TEXT_DOMAIN) },
                { value: "competition", label: __("Competition License", TEXT_DOMAIN) },
              ]}
            />
            <LessonSelect
              value={participant.lesson_id || ""}
              lessons={lessons}
              onChange={(value) => change("lesson_id", value)}
            />

            {participant.license_type !== "competition" && (
              <div className="field-wrapper">
                <div className="field-label">{__("Health Questionnaire", TEXT_DOMAIN)}</div>
                <UploadField
                  file={participant.health_questionnaire}
                  type="health_questionnaire"
                  url={presignUrl}
                  onChange={(file) => change("health_questionnaire", file)}
                />
              </div>
            )}

            {participant.license_type === "competition" && (
              <>
                <p className="field-hint">
                  {__("Required Documents for Competition License", TEXT_DOMAIN)}
                </p>
                <div className="field-wrapper">
                  <div className="field-label">{__("ID Photo", TEXT_DOMAIN)}</div>
                  <UploadField
                    file={participant.identity_photo}
                    type="identity_photo"
                    url={presignUrl}
                    onChange={(file) => change("identity_photo", file)}
                  />
                </div>
                <div className="field-wrapper">
                  <div className="field-label">{__("Medical Certificate", TEXT_DOMAIN)}</div>
                  <UploadField
                    file={participant.medical_certificate}
                    type="medical_certificate"
                    url={presignUrl}
                    onChange={(file) => change("medical_certificate", file)}
                  />
                </div>
                <div className="wm-grid">
                  <TextField
                    label={__("Medical certificate date", TEXT_DOMAIN)}
                    type="date"
                    required
                    value={participant.medical_certificate_date}
                    onChange={(value) => change("medical_certificate_date", value)}
                    hint={__("The certificate must be less than one year old.", TEXT_DOMAIN)}
                  />
                  <TextField
                    label={__("Doctor's name", TEXT_DOMAIN)}
                    required
                    value={participant.doctor}
                    onChange={(value) => change("doctor", value)}
                  />
                </div>
              </>
            )}
          </section>

          <section className="wm-section">
            <h4>{__("Pass'Sport", TEXT_DOMAIN)}</h4>
            <TextField
              label={__("Pass'Sport code (optional)", TEXT_DOMAIN)}
              value={participant.pass_sport_code}
              onChange={(value) => change("pass_sport_code", value)}
              hint={
                <>
                  {__(
                    "If this person is entitled to the Pass'Sport, enter their code: its amount will be deducted from the price once checked by the club.",
                    TEXT_DOMAIN,
                  )}{" "}
                  <a href="https://www.pass.sports.gouv.fr/" target="_blank" rel="noopener noreferrer">
                    {__("Am I entitled to the Pass'Sport?", TEXT_DOMAIN)}
                  </a>
                </>
              }
            />
          </section>

          <CheckboxField
            label={__("I consent to being photographed during the classes.", TEXT_DOMAIN)}
            checked={participant.agree_photo}
            onChange={(checked) => change("agree_photo", checked)}
          />
          <TextField
            label={__("Additional Information", TEXT_DOMAIN)}
            multiline
            rows={2}
            value={participant.comment}
            onChange={(value) => change("comment", value)}
          />
        </article>
      )}

      <Actions>
        <Button secondary onClick={onAddParticipant}>
          + {__("Add a Person", TEXT_DOMAIN)}
        </Button>
        <Button onClick={onNext} disabled={!canNext}>
          {__("Next", TEXT_DOMAIN)}
        </Button>
      </Actions>
    </div>
  );
}
