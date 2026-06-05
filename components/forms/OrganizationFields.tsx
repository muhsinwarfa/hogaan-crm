import { TextInput } from "@/components/fields/TextInput";
import { TextArea } from "@/components/fields/TextArea";
import { Select } from "@/components/fields/Select";
import { GEOGRAPHIES, ORG_TYPES, OWNERS, SOURCES } from "@/lib/enums";
import type { Organization } from "@/lib/types";
import { HiddenRef } from "./HiddenRef";

export function OrganizationFields({ initial }: { initial?: Organization }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {initial ? <HiddenRef id={initial.id} updatedAt={initial.updated_at} /> : null}

      <div className="sm:col-span-2">
        <TextInput name="name" label="Name" required defaultValue={initial?.name} autoFocus={!initial} />
      </div>
      <Select name="org_type" label="Organization type" options={ORG_TYPES} defaultValue={initial?.org_type} />
      <Select name="geography" label="Geography" options={GEOGRAPHIES} defaultValue={initial?.geography} />
      <Select name="source" label="Source" options={SOURCES} defaultValue={initial?.source} />
      <Select
        name="relationship_owner"
        label="Relationship owner"
        options={OWNERS}
        defaultValue={initial?.relationship_owner}
      />
      <div className="sm:col-span-2">
        <TextInput name="website" label="Website" type="url" defaultValue={initial?.website} placeholder="https://" />
      </div>
      <div className="sm:col-span-2">
        <TextInput name="context" label="Context" defaultValue={initial?.context} hint="One line." />
      </div>
      <div className="sm:col-span-2">
        <TextArea name="notes" label="Notes" defaultValue={initial?.notes} />
      </div>
    </div>
  );
}
