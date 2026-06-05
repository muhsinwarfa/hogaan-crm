import Link from "next/link";

/**
 * Persistent "+ Log" shortcut to the 60-second interaction form. Rendered as a
 * header button on desktop and a fixed bottom-right FAB on mobile, so it is one
 * tap away from every page.
 */
export function LogButton({ variant }: { variant: "header" | "fab" }) {
  if (variant === "header") {
    return (
      <Link
        href="/interactions/new"
        className="focus-ring hidden min-h-tap items-center rounded-xl bg-white px-4 text-sm font-semibold text-navy transition-colors hover:bg-sky md:inline-flex"
      >
        + Log
      </Link>
    );
  }

  return (
    <Link
      href="/interactions/new"
      aria-label="Log an interaction"
      className="focus-ring fixed bottom-5 right-5 z-40 inline-flex min-h-tap min-w-tap items-center justify-center rounded-full bg-navy px-5 text-sm font-semibold text-white shadow-lg shadow-navy/30 md:hidden"
    >
      + Log
    </Link>
  );
}
