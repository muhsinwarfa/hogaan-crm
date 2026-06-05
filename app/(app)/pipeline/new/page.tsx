import { listOrgOptions } from "@/lib/queries";
import { createOpportunity } from "@/lib/actions/opportunities";
import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { EmptyState } from "@/components/EmptyState";
import { OpportunityFields } from "@/components/forms/OpportunityFields";

export const dynamic = "force-dynamic";
export const metadata = { title: "New opportunity · Hogaan CRM" };

export default async function NewOpportunityPage() {
  const orgOptions = await listOrgOptions();

  return (
    <div className="space-y-5">
      <PageHeader kicker="Pipeline" title="New opportunity" />
      {orgOptions.length === 0 ? (
        <EmptyState
          title="Add an organization first"
          description="Every opportunity belongs to an organization."
          action={{ href: "/organizations/new", label: "+ New organization" }}
        />
      ) : (
        <FormCard>
          <FormShell action={createOpportunity} submitLabel="Create" cancelHref="/pipeline">
            <OpportunityFields orgOptions={orgOptions} />
          </FormShell>
        </FormCard>
      )}
    </div>
  );
}
