import { useState, type ReactNode } from "react";

let idCounter = 0;
const nextId = () => `wm-field-${++idCounter}`;

type BaseProps = {
  label: ReactNode;
  required?: boolean;
  hint?: ReactNode;
  id?: string;
};

function Wrapper({
  id,
  label,
  required,
  hint,
  children,
}: BaseProps & { id: string; children: ReactNode }) {
  return (
    <div className="field-wrapper">
      <label className="field-label" htmlFor={id}>
        {label}
        {required && <span className="required">*</span>}
      </label>
      {children}
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

/** Text input with its label above, like the event registration form. */
export function TextField({
  label,
  required,
  hint,
  value,
  onChange,
  type,
  multiline,
  rows,
  id,
}: BaseProps & {
  value: string | undefined | null;
  onChange: (value: string) => void;
  type?: string;
  multiline?: boolean;
  rows?: number;
}) {
  const generatedId = useStableId();
  const fieldId = id ?? generatedId;
  return (
    <Wrapper id={fieldId} label={label} required={required} hint={hint}>
      {multiline ? (
        <textarea
          id={fieldId}
          className="text-field"
          rows={rows ?? 3}
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={fieldId}
          type={type ?? "text"}
          className="text-field"
          required={required}
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </Wrapper>
  );
}

export function SelectField({
  label,
  required,
  hint,
  value,
  onChange,
  options,
  placeholder,
  id,
}: BaseProps & {
  value: string | number | undefined | null;
  onChange: (value: string) => void;
  options: { value: string; label: string; disabled?: boolean }[];
  placeholder?: string;
}) {
  const generatedId = useStableId();
  const fieldId = id ?? generatedId;
  return (
    <Wrapper id={fieldId} label={label} required={required} hint={hint}>
      <select
        id={fieldId}
        className="text-field"
        required={required}
        value={value === undefined || value === null ? "" : String(value)}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{placeholder ?? "-"}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
    </Wrapper>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
  id,
}: {
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
}) {
  const generatedId = useStableId();
  const fieldId = id ?? generatedId;
  return (
    <div className="field-wrapper">
      <label className="field-label field-checkbox" htmlFor={fieldId}>
        <input
          id={fieldId}
          type="checkbox"
          checked={!!checked}
          onChange={(event) => onChange(event.target.checked)}
        />{" "}
        {label}
      </label>
    </div>
  );
}

function useStableId() {
  const [id] = useState(nextId);
  return id;
}
