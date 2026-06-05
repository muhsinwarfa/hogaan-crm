export const metadata = { title: "Unlock · Hogaan CRM" };

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-navy-deep px-5 py-12">
      <div className="w-full max-w-sm rounded-2xl bg-white p-7 shadow-xl">
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          Hogaan
        </p>
        <h1 className="mt-1 font-heading text-2xl font-semibold text-navy">Hogaan CRM</h1>
        <p className="mt-2 text-sm text-slate">Enter the shared passcode to continue.</p>

        {error ? (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            Incorrect passcode. Please try again.
          </p>
        ) : null}

        <form method="post" action="/api/unlock" className="mt-5 space-y-4">
          <div>
            <label htmlFor="passcode" className="block text-sm font-medium text-slate">
              Passcode
            </label>
            <input
              id="passcode"
              name="passcode"
              type="password"
              autoComplete="current-password"
              autoFocus
              required
              className="focus-ring mt-1.5 block w-full min-h-tap rounded-xl border border-sky bg-ice px-3.5 text-base text-ink placeholder:text-slate/60"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="focus-ring min-h-tap w-full rounded-xl bg-navy px-4 text-base font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            Unlock
          </button>
        </form>
      </div>
    </main>
  );
}
