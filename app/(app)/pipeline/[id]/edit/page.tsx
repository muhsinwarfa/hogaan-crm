import { notFound } from "next/navigation";
import { getOpportunity, listOrgOptions } from "@/lib/queries";
import { deleteOpportunity, updateOpportunity } from "@/lib/actions/opportunities";
import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { OpportunityFields } from "@/components/forms/OpportunityFields";
import { DeleteButton } from "@/components/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit opportunity · Hogaan CRM" };

export default async function EditOpportunityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [opportunity, orgOptions] = await Promise.all([getOpportunity(id), listOrgOptions()]);
  if (!opportunity) notFound();

  return (
    <div className="space-y-5">
      <PageHeader kicker="Pipeline" title="Edit opportunity" />
      <FormCard>
        <FormShell action={updateOpportunity} submitLabel="Save" cancelHref="/pipeline">
          <OpportunityFields initial={opportunity} orgOptions={orgOptions} />
        </FormShell>
      </FormCard>
      <FormCard title="Delete">
        <DeleteButton action={deleteOpportunity} id={opportunity.id} label="Delete opportunity" />
      </FormCard>
    </div>
  );
}
