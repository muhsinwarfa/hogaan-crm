import { AppShell } from "@/components/AppShell";

/** Wraps every authenticated page in the brand shell. /unlock lives outside this group. */
export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
