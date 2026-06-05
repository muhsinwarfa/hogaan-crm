import type { ReactNode } from "react";

/** White card frame for forms and the delete section. */
export function FormCard({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-sky bg-white p-5 shadow-sm sm:p-6">
      {title ? (
        <h2 className="mb-4 font-heading text-base font-semibold text-navy">{title}</h2>
      ) : null}
      {children}
    </div>
  );
}
