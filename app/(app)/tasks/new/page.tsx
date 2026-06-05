import { listOrgOptions } from "@/lib/queries";
import { createTask } from "@/lib/actions/tasks";
import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { TaskFields } from "@/components/forms/TaskFields";

export const dynamic = "force-dynamic";
export const metadata = { title: "New task · Hogaan CRM" };

export default async function NewTaskPage() {
  const orgOptions = await listOrgOptions();

  return (
    <div className="space-y-5">
      <PageHeader kicker="Tasks" title="New task" />
      <FormCard>
        <FormShell action={createTask} submitLabel="Create" cancelHref="/tasks">
          <TaskFields orgOptions={orgOptions} />
        </FormShell>
      </FormCard>
    </div>
  );
}
