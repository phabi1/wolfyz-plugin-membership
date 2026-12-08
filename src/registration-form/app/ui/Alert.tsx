import type { ReactNode } from "react";

export function Alert({
  severity,
  children,
}: {
  severity: "error" | "success" | "info";
  children: ReactNode;
}) {
  return (
    <div className={`wm-alert is-${severity}`} role={severity === "error" ? "alert" : "status"}>
      {children}
    </div>
  );
}
