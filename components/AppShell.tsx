import Link from "next/link";
import type { ReactNode } from "react";
import { NavLinks } from "./NavLinks";
import { LogButton } from "./LogButton";

/** Brand shell: navy header with wordmark + nav + desktop Log button; mobile Log FAB. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="bg-navy text-white">
        <div className="mx-auto max-w-5xl px-4 pt-4">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="focus-ring rounded-lg">
              <span className="font-heading text-lg font-semibold tracking-tight">Hogaan CRM</span>
            </Link>
            <LogButton variant="header" />
          </div>
          <div className="mt-3 pb-2">
            <NavLinks />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 pb-24 md:pb-10">{children}</main>

      <LogButton variant="fab" />
    </div>
  );
}
