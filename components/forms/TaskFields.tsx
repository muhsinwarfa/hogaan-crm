import { TextInput } from "@/components/fields/TextInput";
import { Select } from "@/components/fields/Select";
import { DateInput } from "@/components/fields/DateInput";
import { OWNERS, TASK_STATUSES } from "@/lib/enums";
import type { OrgOption, Task } from "@/lib/types";
import { HiddenRef } from "./HiddenRef";

export function TaskFields({ initial, orgOptions }: { initial?: Task; orgOptions: OrgOption[] }) {
  const orgs = orgOptions.map((o) => ({ value: o.id, label: o.name }));
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {initial ? <HiddenRef id={initial.id} updatedAt={initial.updated_at} /> : null}

      <div className="sm:col-span-2">
        <TextInput name="title" label="Title" required defaultValue={initial?.title} autoFocus={!initial} />
      </div>
      <Select
        name="organization_id"
        label="Organization"
        options={orgs}
        defaultValue={initial?.organization_id}
        placeholder="None"
      />
      <Select name="owner" label="Owner" options={OWNERS} defaultValue={initial?.owner} />
      <DateInput name="due_date" label="Due date" defaultValue={initial?.due_date} />
      <Select
        name="status"
        label="Status"
        options={TASK_STATUSES}
        defaultValue={initial?.status ?? "Open"}
        required
      />
    </div>
  );
}
