"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ children = "Save" }: { children?: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="focus-ring min-h-tap w-full rounded-xl bg-navy px-4 text-base font-semibold text-white transition-colors hover:bg-navy-deep disabled:opacity-60 sm:w-auto"
    >
      {pending ? "Saving…" : children}
    </button>
  );
}
