/**
 * Labelled input, textarea or select with an inline error message (dark theme).
 * Used by every public form.
 */
interface FormFieldProps {
  id: string;
  label: string;
  name: string;
  type?: "text" | "email" | "tel" | "date" | "textarea" | "select";
  value: string;
  error?: string;
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  onChange: (value: string) => void;
}

const baseInput =
  "mt-1 w-full rounded-lg border border-white/15 bg-obsidian/70 px-3 py-2.5 text-white placeholder:text-white/30 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

export default function FormField({
  id,
  label,
  name,
  type = "text",
  value,
  error,
  required = false,
  options = [],
  autoComplete,
  onChange,
}: FormFieldProps) {
  const errorId = `${id}-error`;
  const common = {
    id,
    name,
    value,
    required,
    autoComplete,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    className: `${baseInput} ${error ? "border-red-500" : ""}`,
  };
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-white/85">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      {type === "textarea" ? (
        <textarea rows={4} {...common} onChange={(e) => onChange(e.target.value)} />
      ) : type === "select" ? (
        <select {...common} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select…</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input type={type} {...common} onChange={(e) => onChange(e.target.value)} />
      )}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
