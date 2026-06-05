import { Field, controlClass } from "./Field";

export function TextInput({
  name,
  label,
  defaultValue,
  required,
  type = "text",
  placeholder,
  hint,
  inputMode,
  autoFocus,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  required?: boolean;
  type?: "text" | "email" | "url" | "tel" | "number";
  placeholder?: string;
  hint?: string;
  inputMode?: "text" | "decimal" | "numeric" | "tel" | "email" | "url";
  autoFocus?: boolean;
}) {
  return (
    <Field label={label} htmlFor={name} required={required} hint={hint}>
      <input
        id={name}
        name={name}
        type={type}
        inputMode={inputMode}
        defaultValue={defaultValue ?? ""}
        required={required}
        placeholder={placeholder}
        autoFocus={autoFocus}
        step={type === "number" ? "any" : undefined}
        className={controlClass}
      />
    </Field>
  );
}
