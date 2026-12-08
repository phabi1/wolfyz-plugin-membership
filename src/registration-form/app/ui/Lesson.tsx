import { __ } from "@wordpress/i18n";
import type { Lesson as LessonModel } from "../models/lesson";
import { formatDay, formatTime } from "../pipes";
import { TEXT_DOMAIN } from "../utils";

export function lessonTitle(lesson: LessonModel): string {
  return lesson.title || `Cours #${lesson.id}`;
}

export function lessonSchedule(lesson: LessonModel): string {
  return `${formatDay(lesson.day)} ${formatTime(lesson.lesson_start)} - ${formatTime(lesson.lesson_end)}`.trim();
}

export function lessonAvailableSpots(lesson: LessonModel): number {
  return Math.max((lesson.participant_max ?? 0) - (lesson.participant_nb ?? 0), 0);
}

/** One line per lesson: title, then schedule and remaining places. */
export function Lesson({ lesson }: { lesson: LessonModel }) {
  return (
    <span className="wm-lesson">
      <span className="wm-lesson-title">{lessonTitle(lesson)}</span>
      <span className="wm-lesson-meta">
        {lessonSchedule(lesson)} · {lessonAvailableSpots(lesson)}{" "}
        {__("Available spots", TEXT_DOMAIN)}
      </span>
    </span>
  );
}
