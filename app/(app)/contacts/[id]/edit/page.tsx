import { notFound } from "next/navigation";
import { getContact, listOrgOptions } from "@/lib/queries";
import { deleteContact, updateContact } from "@/lib/actions/contacts";
import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { ContactFields } from "@/components/forms/ContactFields";
import { DeleteButton } from "@/components/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit contact · Hogaan CRM" };

export default async function EditContactPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [contact, orgOptions] = await Promise.all([getContact(id), listOrgOptions()]);
  if (!contact) notFound();

  return (
    <div className="space-y-5">
      <PageHeader kicker="Contacts" title="Edit contact" />
      <FormCard>
        <FormShell action={updateContact} submitLabel="Save" cancelHref="/contacts">
          <ContactFields initial={contact} orgOptions={orgOptions} />
        </FormShell>
      </FormCard>
      <FormCard title="Delete">
        <DeleteButton action={deleteContact} id={contact.id} label="Delete contact" />
      </FormCard>
    </div>
  );
}
