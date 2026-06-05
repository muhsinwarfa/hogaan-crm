import { TextArea } from "@/components/fields/TextArea";
import { Select } from "@/components/fields/Select";
import { DateInput } from "@/components/fields/DateInput";
import { CHANNELS, OWNERS } from "@/lib/enums";
import type { ContactOption, Interaction, OrgOption } from "@/lib/types";
import { HiddenRef } from "./HiddenRef";

/**
 * Used both for /interactions/new (the 60-second log — date pre-filled to today,
 * two selects, two text fields) and for editing.
 */
export function InteractionFields({
  initial,
  orgOptions,
  contactOptions,
  defaultDate,
}: {
  initial?: Interaction;
  orgOptions: OrgOption[];
  contactOptions: ContactOption[];
  defaultDate: string;
}) {
  const orgs = orgOptions.map((o) => ({ value: o.id, label: o.name }));
  const contacts = contactOptions.map((c) => ({ value: c.id, label: c.name }));

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {initial ? <HiddenRef id={initial.id} updatedAt={initial.updated_at} /> : null}

      <DateInput
        name="occurred_on"
        label="Date"
        required
        defaultValue={initial?.occurred_on ?? defaultDate}
      />
      <Select
        name="organization_id"
        label="Organization"
        options={orgs}
        defaultValue={initial?.organization_id}
        required
      />
      <Select
        name="contact_id"
        label="Contact"
        options={contacts}
        defaultValue={initial?.contact_id}
        placeholder="None"
      />
      <Select name="channel" label="Channel" options={CHANNELS} defaultValue={initial?.channel} />
      <Select name="logged_by" label="Logged by" options={OWNERS} defaultValue={initial?.logged_by} />
      <div className="sm:col-span-2">
        <TextArea name="summary" label="Summary" defaultValue={initial?.summary} rows={2} />
      </div>
      <div className="sm:col-span-2">
        <TextArea name="outcome" label="Outcome" defaultValue={initial?.outcome} rows={2} />
      </div>
    </div>
  );
}
