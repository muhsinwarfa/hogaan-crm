import type { ReactNode } from "react";

/** Label + control wrapper. Required fields get a gold asterisk. */
export function Field({
  label,
  htmlFor,
  required,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  required?: boolean;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-slate">
        {label}
        {required ? <span className="text-gold"> *</span> : null}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint ? <p className="mt-1 text-xs text-slate/80">{hint}</p> : null}
    </div>
  );
}

/** Shared control classes — 44px tap target, 16px text (no iOS zoom), brand borders. */
export const controlClass =
  "focus-ring block w-full min-h-tap rounded-xl border border-sky bg-white px-3.5 py-2 text-base text-ink placeholder:text-slate/50";
