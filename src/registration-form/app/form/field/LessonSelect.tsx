import { __ } from "@wordpress/i18n";
import type { Lesson as LessonModel } from "../../models/lesson";
import { TEXT_DOMAIN } from "../../utils";
import { lessonAvailableSpots, lessonSchedule, lessonTitle } from "../../ui/Lesson";
import { SelectField } from "./Fields";

export function LessonSelect({
  value,
  lessons,
  onChange,
}: {
  value: string | number;
  lessons: LessonModel[];
  onChange: (value: string) => void;
}) {
  return (
    <SelectField
      label={__("Desired Course", TEXT_DOMAIN)}
      required
      value={value}
      onChange={onChange}
      placeholder={
        lessons.length === 0
          ? __("No course available", TEXT_DOMAIN)
          : __("Choose a course", TEXT_DOMAIN)
      }
      options={lessons.map((lesson) => ({
        value: String(lesson.id),
        label: `${lessonTitle(lesson)} — ${lessonSchedule(lesson)} (${lessonAvailableSpots(lesson)} ${__("Available spots", TEXT_DOMAIN)})`,
      }))}
    />
  );
}
