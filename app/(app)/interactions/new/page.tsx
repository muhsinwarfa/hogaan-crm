import { listContactOptions, listOrgOptions } from "@/lib/queries";
import { createInteraction } from "@/lib/actions/interactions";
import { todayISO } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { EmptyState } from "@/components/EmptyState";
import { InteractionFields } from "@/components/forms/InteractionFields";

export const dynamic = "force-dynamic";
export const metadata = { title: "Log interaction · Hogaan CRM" };

/** The 60-second log: date pre-filled to today, two selects, two text fields, save. */
export default async function NewInteractionPage() {
  const [orgOptions, contactOptions] = await Promise.all([
    listOrgOptions(),
    listContactOptions(),
  ]);

  return (
    <div className="space-y-5">
      <PageHeader kicker="Activity" title="Log interaction" />
      {orgOptions.length === 0 ? (
        <EmptyState
          title="Add an organization first"
          description="Interactions are logged against an organization."
          action={{ href: "/organizations/new", label: "+ New organization" }}
        />
      ) : (
        <FormCard>
          <FormShell action={createInteraction} submitLabel="Save" cancelHref="/interactions">
            <InteractionFields
              orgOptions={orgOptions}
              contactOptions={contactOptions}
              defaultDate={todayISO()}
            />
          </FormShell>
        </FormCard>
      )}
    </div>
  );
}
