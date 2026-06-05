import Link from "next/link";

/** List/section header: gold kicker + title, with an optional primary action button. */
export function PageHeader({
  kicker,
  title,
  action,
}: {
  kicker?: string;
  title: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        {kicker ? (
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            {kicker}
          </p>
        ) : null}
        <h1 className="font-heading text-xl font-semibold text-navy sm:text-2xl">{title}</h1>
      </div>
      {action ? (
        <Link
          href={action.href}
          className="focus-ring inline-flex min-h-tap items-center rounded-xl bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
        >
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
