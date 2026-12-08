import type { ReactNode } from "react";

/** Label / value list, like the summary of the event registration form. */
export function Details({ cols, children }: { cols?: number; children: ReactNode }) {
  return <div className={`ui-details${cols ? ` columns-${cols}` : ""}`}>{children}</div>;
}

export function DetailItem({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="ui-detail-item">
      <div className="ui-detail-item-label">{label}</div>
      <div className="ui-detail-item-value">{children}</div>
    </div>
  );
}
