import { __ } from "@wordpress/i18n";
import { isParticipantMinor } from "../helpers";
import type { Contact } from "../models/contact";
import type { Lesson as LessonModel } from "../models/lesson";
import type { Participant } from "../models/participant";
import { formatPrice } from "../pipes";
import { Address } from "../ui/Address";
import { Actions, Button } from "../ui/Button";
import { DetailItem, Details } from "../ui/Details";
import { FilePreview } from "../ui/FilePreview";
import { Lesson } from "../ui/Lesson";
import { TEXT_DOMAIN } from "../utils";

const notProvided = () => __("Not provided", TEXT_DOMAIN);

function guardian(tutor?: { firstname?: string; lastname?: string }) {
  const name = `${tutor?.firstname || ""} ${tutor?.lastname || ""}`.trim();
  return name || notProvided();
}

export function ReviewStep({
  contact,
  participants,
  lessons,
  totalToPay,
  onBack,
  onSubmit,
  submitting,
}: {
  contact: Contact;
  participants: Participant[];
  lessons: LessonModel[];
  totalToPay: number;
  submitting: boolean;
  onBack: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="wm-step">
      <h3>{__("Review Your Registration", TEXT_DOMAIN)}</h3>

      <section>
        <h4>{__("Participants", TEXT_DOMAIN)}</h4>
        {participants.map((participant, index) => {
          const lesson = lessons.find((item) => String(item.id) === String(participant.lesson_id));
          const competition = participant.license_type === "competition";

          return (
            <div key={index} className="ui-card participant-card">
              <div className="participant-card-header">
                <h4>
                  {__("Person", TEXT_DOMAIN)} {index + 1} · {participant.firstname} {participant.lastname}
                </h4>
              </div>
              <Details cols={2}>
                <DetailItem label={__("Birthdate", TEXT_DOMAIN)}>{participant.birthdate || notProvided()}</DetailItem>
                <DetailItem label={__("Gender", TEXT_DOMAIN)}>
                  {participant.gender === "male"
                    ? __("Male", TEXT_DOMAIN)
                    : participant.gender === "female"
                      ? __("Female", TEXT_DOMAIN)
                      : notProvided()}
                </DetailItem>
                <DetailItem label={__("Nationality", TEXT_DOMAIN)}>{participant.nationality || notProvided()}</DetailItem>
                <DetailItem label={__("Address", TEXT_DOMAIN)}>
                  {participant.address ? <Address value={participant.address} /> : notProvided()}
                </DetailItem>
                <DetailItem label={__("License Type", TEXT_DOMAIN)}>
                  {competition ? __("Competition", TEXT_DOMAIN) : __("Hobby", TEXT_DOMAIN)}
                </DetailItem>
                <DetailItem label={__("Lesson", TEXT_DOMAIN)}>
                  {lesson ? <Lesson lesson={lesson} /> : __("Not selected", TEXT_DOMAIN)}
                </DetailItem>
                {isParticipantMinor(participant.birthdate) && (
                  <>
                    <DetailItem label={__("Guardian 1", TEXT_DOMAIN)}>{guardian(participant.tutor1)}</DetailItem>
                    <DetailItem label={__("Guardian 2", TEXT_DOMAIN)}>{guardian(participant.tutor2)}</DetailItem>
                  </>
                )}
                {!competition && (
                  <DetailItem label={__("Health Questionnaire", TEXT_DOMAIN)}>
                    {participant.health_questionnaire ? (
                      <FilePreview file={participant.health_questionnaire} />
                    ) : (
                      __("File not added", TEXT_DOMAIN)
                    )}
                  </DetailItem>
                )}
                {competition && (
                  <>
                    <DetailItem label={__("Identity Photo", TEXT_DOMAIN)}>
                      {participant.identity_photo ? (
                        <FilePreview file={participant.identity_photo} />
                      ) : (
                        __("File not added", TEXT_DOMAIN)
                      )}
                    </DetailItem>
                    <DetailItem label={__("Medical Certificate", TEXT_DOMAIN)}>
                      {participant.medical_certificate ? (
                        <FilePreview file={participant.medical_certificate} />
                      ) : (
                        __("File not added", TEXT_DOMAIN)
                      )}
                    </DetailItem>
                    <DetailItem label={__("Medical certificate date", TEXT_DOMAIN)}>
                      {participant.medical_certificate_date
                        ? participant.medical_certificate_date.split("-").reverse().join("/")
                        : notProvided()}
                    </DetailItem>
                    <DetailItem label={__("Doctor's name", TEXT_DOMAIN)}>
                      {participant.doctor || notProvided()}
                    </DetailItem>
                  </>
                )}
                {participant.pass_sport_code && (
                  <DetailItem label={__("Pass'Sport", TEXT_DOMAIN)}>
                    {participant.pass_sport_code} ({__("deducted once checked by the club", TEXT_DOMAIN)})
                  </DetailItem>
                )}
                {participant.comment && (
                  <DetailItem label={__("Comment", TEXT_DOMAIN)}>{participant.comment}</DetailItem>
                )}
              </Details>
            </div>
          );
        })}
      </section>

      <section>
        <h4>{__("Contact", TEXT_DOMAIN)}</h4>
        <div className="ui-card">
          <Details cols={2}>
            <DetailItem label={__("Name", TEXT_DOMAIN)}>
              {contact.firstname} {contact.lastname}
            </DetailItem>
            <DetailItem label={__("Email", TEXT_DOMAIN)}>{contact.email}</DetailItem>
            <DetailItem label={__("Phone", TEXT_DOMAIN)}>{contact.phone}</DetailItem>
            {contact.notes && (
              <DetailItem label={__("Message or special request", TEXT_DOMAIN)}>{contact.notes}</DetailItem>
            )}
          </Details>
        </div>
      </section>

      <section className="we-registration-summary-total">
        <strong>{__("Total to Pay", TEXT_DOMAIN)}</strong>
        <strong>{formatPrice(totalToPay)}</strong>
      </section>

      <Actions>
        <Button secondary onClick={onBack} disabled={submitting}>
          {__("Back", TEXT_DOMAIN)}
        </Button>
        <Button onClick={onSubmit} disabled={submitting}>
          {submitting ? __("Saving...", TEXT_DOMAIN) : __("Confirm", TEXT_DOMAIN)}
        </Button>
      </Actions>
    </div>
  );
}
