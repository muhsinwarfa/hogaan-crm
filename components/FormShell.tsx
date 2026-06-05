"use client";

import Link from "next/link";
import { useActionState } from "react";
import { SubmitButton } from "./SubmitButton";
import type { FormState } from "@/lib/actions/_shared";

type Action = (state: FormState, formData: FormData) => Promise<FormState>;

/**
 * Wraps an entity form: wires the server action via useActionState, shows any
 * returned error inline, and renders Save + Cancel. Required fields carry HTML
 * `required`, so the browser blocks empty submits before the action runs; the
 * action's validation is the server-side backstop.
 */
export function FormShell({
  action,
  submitLabel = "Save",
  cancelHref,
  children,
}: {
  action: Action;
  submitLabel?: string;
  cancelHref: string;
  children: React.ReactNode;
}) {
  const [state, formAction] = useActionState(action, {});
  return (
    <form action={formAction} className="space-y-5">
      {state.error ? (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          {state.error}
        </p>
      ) : null}

      {children}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <SubmitButton>{submitLabel}</SubmitButton>
        <Link
          href={cancelHref}
          className="focus-ring inline-flex min-h-tap items-center rounded-xl px-4 text-sm font-medium text-slate hover:text-navy"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
