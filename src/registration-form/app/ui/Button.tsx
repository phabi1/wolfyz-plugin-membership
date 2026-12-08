import type { ReactNode } from "react";

/** Theme button (wp-element-button), like the event registration form. */
export function Button({
  children,
  onClick,
  disabled,
  secondary,
  type,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  /** Outlined variant, for "Back" or "Add". */
  secondary?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type ?? "button"}
      className={`wp-element-button${secondary ? " is-secondary" : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function Actions({ children }: { children: ReactNode }) {
  return <div className="stepper-actions">{children}</div>;
}
