"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/actions/_shared";

type DeleteAction = (state: FormState, formData: FormData) => Promise<FormState>;

/**
 * Confirm-then-delete. Renders inline any error the action returns (e.g. an
 * organization that still has linked records → "remove linked records first").
 */
export function DeleteButton({
  action,
  id,
  label = "Delete",
}: {
  action: DeleteAction;
  id: string;
  label?: string;
}) {
  const [state, formAction] = useActionState(action, {});
  return (
    <form action={formAction} className="space-y-2">
      <input type="hidden" name="id" value={id} />
      {state.error ? (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        onClick={(e) => {
          if (!window.confirm("Delete this record? This cannot be undone.")) {
            e.preventDefault();
          }
        }}
        className="focus-ring min-h-tap rounded-xl border border-red-300 px-4 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50"
      >
        {label}
      </button>
    </form>
  );
}
