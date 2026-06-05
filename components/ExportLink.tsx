/** Link to a CSV export route. Uses a plain anchor so the browser downloads the file. */
export function ExportLink({ entity }: { entity: string }) {
  return (
    <a
      href={`/api/export/${entity}`}
      className="focus-ring inline-flex min-h-tap items-center text-sm font-medium text-blue hover:underline"
    >
      Export CSV
    </a>
  );
}
