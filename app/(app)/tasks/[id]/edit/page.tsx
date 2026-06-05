import { notFound } from "next/navigation";
import { getTask, listOrgOptions } from "@/lib/queries";
import { deleteTask, updateTask } from "@/lib/actions/tasks";
import { PageHeader } from "@/components/PageHeader";
import { FormCard } from "@/components/FormCard";
import { FormShell } from "@/components/FormShell";
import { TaskFields } from "@/components/forms/TaskFields";
import { DeleteButton } from "@/components/DeleteButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit task · Hogaan CRM" };

export default async function EditTaskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [task, orgOptions] = await Promise.all([getTask(id), listOrgOptions()]);
  if (!task) notFound();

  return (
    <div className="space-y-5">
      <PageHeader kicker="Tasks" title="Edit task" />
      <FormCard>
        <FormShell action={updateTask} submitLabel="Save" cancelHref="/tasks">
          <TaskFields initial={task} orgOptions={orgOptions} />
        </FormShell>
      </FormCard>
      <FormCard title="Delete">
        <DeleteButton action={deleteTask} id={task.id} label="Delete task" />
      </FormCard>
    </div>
  );
}
