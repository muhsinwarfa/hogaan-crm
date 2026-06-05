/** Hidden id + updated_at fields for edit forms (drives the optimistic-concurrency guard). */
export function HiddenRef({ id, updatedAt }: { id: string; updatedAt: string }) {
  return (
    <>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="updated_at" value={updatedAt} />
    </>
  );
}
