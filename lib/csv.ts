/**
 * Minimal RFC-4180 CSV writer. Prepends a UTF-8 BOM so Excel opens accented
 * characters (e.g. the em dash in "9. Closed — lost") correctly.
 */

type CsvValue = string | number | null | undefined;

const BOM = "﻿";

function escapeCell(value: CsvValue): string {
  if (value === null || value === undefined) return "";
  const s = String(value);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(headers: string[], rows: CsvValue[][]): string {
  const lines = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) => row.map(escapeCell).join(",")),
  ];
  return BOM + lines.join("\r\n");
}

/** Wrap a CSV string in a downloadable attachment response. */
export function csvResponse(filename: string, csv: string): Response {
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
