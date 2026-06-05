import { Field, controlClass } from "./Field";

export function TextArea({
  name,
  label,
  defaultValue,
  required,
  placeholder,
  hint,
  rows = 3,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  rows?: number;
}) {
  return (
    <Field label={label} htmlFor={name} required={required} hint={hint}>
      <textarea
        id={name}
        name={name}
        rows={rows}
        defaultValue={defaultValue ?? ""}
        required={required}
        placeholder={placeholder}
        className={`${controlClass} min-h-[auto] resize-y`}
      />
    </Field>
  );
}
