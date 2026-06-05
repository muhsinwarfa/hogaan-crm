import { listOrgOptions } from "@/lib/queries";
import { createContact } from "@/lib/actions/contacts";
import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { EmptyState } from "@/components/EmptyState";
import { ContactFields } from "@/components/forms/ContactFields";

export const dynamic = "force-dynamic";
export const metadata = { title: "New contact · Hogaan CRM" };

export default async function NewContactPage() {
  const orgOptions = await listOrgOptions();

  return (
    <div className="space-y-5">
      <PageHeader kicker="Contacts" title="New contact" />
      {orgOptions.length === 0 ? (
        <EmptyState
          title="Add an organization first"
          description="Every contact belongs to an organization."
          action={{ href: "/organizations/new", label: "+ New organization" }}
        />
      ) : (
        <FormCard>
          <FormShell action={createContact} submitLabel="Create" cancelHref="/contacts">
            <ContactFields orgOptions={orgOptions} />
          </FormShell>
        </FormCard>
      )}
    </div>
  );
}
