import Link from "next/link";

/** Shown wherever a list or section has zero rows, so empty looks intentional. */
export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="rounded-2xl border border-dashed border-sky bg-white/60 px-6 py-12 text-center">
      <p className="font-heading text-base font-semibold text-navy">{title}</p>
      {description ? <p className="mx-auto mt-1 max-w-sm text-sm text-slate">{description}</p> : null}
      {action ? (
        <Link
          href={action.href}
          className="focus-ring mt-5 inline-flex min-h-tap items-center rounded-xl bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
        >
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
