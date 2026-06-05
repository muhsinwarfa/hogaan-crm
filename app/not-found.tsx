import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-ice px-5 py-12 text-center">
      <div>
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          Hogaan CRM
        </p>
        <h1 className="mt-1 font-heading text-2xl font-semibold text-navy">Not found</h1>
        <p className="mt-2 text-sm text-slate">That record or page doesn’t exist.</p>
        <Link
          href="/"
          className="focus-ring mt-5 inline-flex min-h-tap items-center rounded-xl bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-deep"
        >
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}
