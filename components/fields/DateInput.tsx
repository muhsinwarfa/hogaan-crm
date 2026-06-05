import { Field, controlClass } from "./Field";

export function DateInput({
  name,
  label,
  defaultValue,
  required,
  hint,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  required?: boolean;
  hint?: string;
}) {
  return (
    <Field label={label} htmlFor={name} required={required} hint={hint}>
      <input
        id={name}
        name={name}
        type="date"
        defaultValue={defaultValue ?? ""}
        required={required}
        className={controlClass}
      />
    </Field>
  );
}
