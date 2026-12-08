import type { ReactNode } from "react";

/** Same markup as the event registration form (wolf-events): numbered boxes. */
export function Stepper({
  steps,
  active,
  onSelect,
}: {
  steps: ReactNode[];
  active: number;
  /** Only previous steps can be reached by a click. */
  onSelect?: (index: number) => void;
}) {
  return (
    <div className="stepper">
      <ol className="stepper-header">
        {steps.map((label, index) => {
          const status =
            index === active ? "is-active" : index < active ? "is-done" : "is-upcoming";
          const clickable = !!onSelect && index < active;
          return (
            <li
              key={index}
              className={`stepper-step ${status}${clickable ? " is-clickable" : ""}`}
              aria-current={index === active ? "step" : undefined}
              onClick={clickable ? () => onSelect(index) : undefined}
            >
              <span className="stepper-step-index">{index + 1}</span>
              <span className="stepper-step-label">{label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
