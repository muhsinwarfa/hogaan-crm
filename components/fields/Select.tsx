import { Field, controlClass } from "./Field";

type Option = { value: string; label: string };

function normalize(options: readonly string[] | readonly Option[]): Option[] {
  return options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
}

/** A single-select fed from enum arrays or {value,label} lists. Every lookup uses this. */
export function Select({
  name,
  label,
  options,
  defaultValue,
  required,
  placeholder = "Select…",
  hint,
}: {
  name: string;
  label: string;
  options: readonly string[] | readonly Option[];
  defaultValue?: string | null;
  required?: boolean;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <Field label={label} htmlFor={name} required={required} hint={hint}>
      <select
        id={name}
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
        className={controlClass}
      >
        <option value="">{placeholder}</option>
        {normalize(options).map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
