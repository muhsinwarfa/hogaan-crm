import { notFound } from "next/navigation";
import { getInteraction, listContactOptions, listOrgOptions } from "@/lib/queries";
import { deleteInteraction, updateInteraction } from "@/lib/actions/interactions";
import { todayISO } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { InteractionFields } from "@/components/forms/InteractionFields";
import { DeleteButton } from "@/components/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit interaction · Hogaan CRM" };

export default async function EditInteractionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [interaction, orgOptions, contactOptions] = await Promise.all([
    getInteraction(id),
    listOrgOptions(),
    listContactOptions(),
  ]);
  if (!interaction) notFound();

  return (
    <div className="space-y-5">
      <PageHeader kicker="Activity" title="Edit interaction" />
      <FormCard>
        <FormShell action={updateInteraction} submitLabel="Save" cancelHref="/interactions">
          <InteractionFields
            initial={interaction}
            orgOptions={orgOptions}
            contactOptions={contactOptions}
            defaultDate={todayISO()}
          />
        </FormShell>
      </FormCard>
      <FormCard title="Delete">
        <DeleteButton action={deleteInteraction} id={interaction.id} label="Delete interaction" />
      </FormCard>
    </div>
  );
}
