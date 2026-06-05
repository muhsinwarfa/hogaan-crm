import { TextInput } from "@/components/fields/TextInput";
import { TextArea } from "@/components/fields/TextArea";
import { Select } from "@/components/fields/Select";
import { WARMTHS } from "@/lib/enums";
import type { Contact, OrgOption } from "@/lib/types";
import { HiddenRef } from "./HiddenRef";

export function ContactFields({
  initial,
  orgOptions,
}: {
  initial?: Contact;
  orgOptions: OrgOption[];
}) {
  const orgs = orgOptions.map((o) => ({ value: o.id, label: o.name }));
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {initial ? <HiddenRef id={initial.id} updatedAt={initial.updated_at} /> : null}

      <div className="sm:col-span-2">
        <TextInput name="name" label="Name" required defaultValue={initial?.name} autoFocus={!initial} />
      </div>
      <Select
        name="organization_id"
        label="Organization"
        options={orgs}
        defaultValue={initial?.organization_id}
        required
      />
      <Select name="warmth" label="Warmth" options={WARMTHS} defaultValue={initial?.warmth} />
      <TextInput name="title" label="Title" defaultValue={initial?.title} />
      <TextInput name="email" label="Email" type="email" defaultValue={initial?.email} />
      <TextInput
        name="phone_whatsapp"
        label="Phone / WhatsApp"
        type="tel"
        defaultValue={initial?.phone_whatsapp}
      />
      <div className="sm:col-span-2">
        <TextArea name="relationship_notes" label="Relationship notes" defaultValue={initial?.relationship_notes} />
      </div>
      <div className="sm:col-span-2">
        <TextArea name="notes" label="Notes" defaultValue={initial?.notes} />
      </div>
    </div>
  );
}
