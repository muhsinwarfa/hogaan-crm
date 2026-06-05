import { notFound } from "next/navigation";
import { getOrganization } from "@/lib/queries";
import { deleteOrganization, updateOrganization } from "@/lib/actions/organizations";
import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { OrganizationFields } from "@/components/forms/OrganizationFields";
import { DeleteButton } from "@/components/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit organization · Hogaan CRM" };

export default async function EditOrganizationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const org = await getOrganization(id);
  if (!org) notFound();

  return (
    <div className="space-y-5">
      <PageHeader kicker="Organizations" title="Edit organization" />
      <FormCard>
        <FormShell action={updateOrganization} submitLabel="Save" cancelHref="/organizations">
          <OrganizationFields initial={org} />
        </FormShell>
      </FormCard>
      <FormCard title="Delete">
        <p className="mb-3 text-sm text-slate">
          Remove this organization. You must first delete its linked contacts, opportunities, and
          interactions.
        </p>
        <DeleteButton action={deleteOrganization} id={org.id} label="Delete organization" />
      </FormCard>
    </div>
  );
}
