import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { OrganizationFields } from "@/components/forms/OrganizationFields";
import { createOrganization } from "@/lib/actions/organizations";

export const metadata = { title: "New organization · Hogaan CRM" };

export default function NewOrganizationPage() {
  return (
    <div className="space-y-5">
      <PageHeader kicker="Organizations" title="New organization" />
      <FormCard>
        <FormShell action={createOrganization} submitLabel="Create" cancelHref="/organizations">
          <OrganizationFields />
        </FormShell>
      </FormCard>
    </div>
  );
}
