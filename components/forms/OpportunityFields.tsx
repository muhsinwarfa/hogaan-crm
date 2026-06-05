import { TextInput } from "@/components/fields/TextInput";
import { Select } from "@/components/fields/Select";
import { DateInput } from "@/components/fields/DateInput";
import { OWNERS, PRICE_REACTIONS, STAGES } from "@/lib/enums";
import type { Opportunity, OrgOption } from "@/lib/types";
import { HiddenRef } from "./HiddenRef";

export function OpportunityFields({
  initial,
  orgOptions,
}: {
  initial?: Opportunity;
  orgOptions: OrgOption[];
}) {
  const orgs = orgOptions.map((o) => ({ value: o.id, label: o.name }));
  const numStr = (v: number | string | null | undefined) => (v != null ? String(v) : undefined);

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
      <Select
        name="stage"
        label="Stage"
        options={STAGES}
        defaultValue={initial?.stage ?? "1. Identified"}
        required
      />
      <Select
        name="owner"
        label="Owner"
        options={OWNERS}
        defaultValue={initial?.owner}
        required
        hint="Required — no orphan deals."
      />
      <Select
        name="price_reaction"
        label="Price reaction"
        options={PRICE_REACTIONS}
        defaultValue={initial?.price_reaction ?? "Not yet presented"}
      />
      <TextInput
        name="cohort_seats"
        label="Cohort seats"
        type="number"
        inputMode="numeric"
        defaultValue={numStr(initial?.cohort_seats)}
      />
      <TextInput
        name="value_usd"
        label="Value (USD)"
        type="number"
        inputMode="decimal"
        defaultValue={numStr(initial?.value_usd)}
      />
      <DateInput name="expected_close" label="Expected close" defaultValue={initial?.expected_close} />
      <DateInput
        name="renewal_trigger_date"
        label="Renewal trigger date"
        defaultValue={initial?.renewal_trigger_date}
      />

      <div className="sm:col-span-2">
        <TextInput
          name="next_action"
          label="Next action"
          required
          defaultValue={initial?.next_action}
          hint="Required — no orphan deals."
        />
      </div>
      <Select
        name="next_action_owner"
        label="Next action owner"
        options={OWNERS}
        defaultValue={initial?.next_action_owner}
      />
      <DateInput
        name="next_action_due"
        label="Next action due"
        required
        defaultValue={initial?.next_action_due}
        hint="Required — no orphan deals."
      />
    </div>
  );
}
