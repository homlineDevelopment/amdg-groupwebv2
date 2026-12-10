"use client";
/**
 * Admin form kit. <AdminForm action={serverAction}> wires a server action with
 * useActionState and shares its result (errors, echoed values) with the fields
 * below it, so each field shows its own error and keeps what was typed.
 */
import { createContext, useActionState, useContext, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { initialFormState, type FormState } from "@/lib/admin-form";

const StateContext = createContext<FormState>(initialFormState);

const inputClass =
  "mt-1.5 w-full rounded-lg border border-white/15 bg-black/30 px-3 py-2.5 text-white placeholder:text-white/30 focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none aria-[invalid=true]:border-red-500";

export function AdminForm({
  action,
  children,
  className = "space-y-5",
}: {
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  children: ReactNode;
  className?: string;
}) {
  const [state, formAction] = useActionState(action, initialFormState);
  return (
    <StateContext value={state}>
      <form action={formAction} className={className} noValidate>
        {state.error && (
          <p role="alert" className="rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {state.error}
          </p>
        )}
        {state.ok && state.message && (
          <p role="status" className="rounded-lg border border-green-500/40 bg-green-500/10 px-4 py-3 text-sm text-green-200">
            {state.message}
          </p>
        )}
        {state.secret && (
          <div className="rounded-lg border border-accent/50 bg-accent/10 px-4 py-3">
            <p className="text-xs font-bold tracking-widest text-accent uppercase">Temporary password (shown once)</p>
            <p className="mt-1 font-mono text-lg tracking-wide text-white select-all">{state.secret}</p>
          </div>
        )}
        {children}
      </form>
    </StateContext>
  );
}

function useField(name: string, defaultValue?: string) {
  const state = useContext(StateContext);
  return {
    error: state.fieldErrors?.[name],
    value: state.values?.[name] ?? defaultValue ?? "",
  };
}

function Label({ htmlFor, label, required, hint }: { htmlFor: string; label: string; required?: boolean; hint?: string }) {
  return (
    <>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-white/85">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      {hint && <p className="mt-0.5 text-xs text-white/45">{hint}</p>}
    </>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={id} className="mt-1 text-sm text-red-400">
      {error}
    </p>
  ) : null;
}

export function Field({
  name,
  label,
  defaultValue,
  type = "text",
  required,
  hint,
  placeholder,
  autoComplete,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  type?: string;
  required?: boolean;
  hint?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = `f-${name}`;
  const isSecret = type === "password";
  const { error, value } = useField(name, defaultValue);
  return (
    <div>
      <Label htmlFor={id} label={label} required={required} hint={hint} />
      <input
        id={id}
        name={name}
        type={type}
        key={isSecret ? undefined : value}
        defaultValue={isSecret ? undefined : value}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={inputClass}
      />
      <ErrorText id={`${id}-err`} error={error} />
    </div>
  );
}

export function TextArea({ name, label, defaultValue, rows = 4, required, hint, placeholder }: { name: string; label: string; defaultValue?: string; rows?: number; required?: boolean; hint?: string; placeholder?: string }) {
  const id = `f-${name}`;
  const { error, value } = useField(name, defaultValue);
  return (
    <div>
      <Label htmlFor={id} label={label} required={required} hint={hint} />
      <textarea
        id={id}
        name={name}
        rows={rows}
        key={value}
        defaultValue={value}
        required={required}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`${inputClass} leading-relaxed`}
      />
      <ErrorText id={`${id}-err`} error={error} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  options,
  defaultValue,
  required,
  hint,
  placeholder = "Select…",
}: {
  name: string;
  label: string;
  options: Array<{ value: string; label: string }>;
  defaultValue?: string;
  required?: boolean;
  hint?: string;
  placeholder?: string;
}) {
  const id = `f-${name}`;
  const { error, value } = useField(name, defaultValue);
  return (
    <div>
      <Label htmlFor={id} label={label} required={required} hint={hint} />
      <select
        id={id}
        name={name}
        key={value}
        defaultValue={value}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={inputClass}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ErrorText id={`${id}-err`} error={error} />
    </div>
  );
}

export function CheckboxField({ name, label, defaultChecked, hint }: { name: string; label: string; defaultChecked?: boolean; hint?: string }) {
  const state = useContext(StateContext);
  const echoed = state.values ? state.values[name] === "on" : undefined;
  const checked = echoed ?? defaultChecked ?? false;
  return (
    <label className="flex items-start gap-3">
      <input type="checkbox" name={name} key={String(checked)} defaultChecked={checked} className="mt-1 h-4 w-4 accent-[#f28c28]" />
      <span>
        <span className="block text-sm font-semibold text-white/85">{label}</span>
        {hint && <span className="block text-xs text-white/45">{hint}</span>}
      </span>
    </label>
  );
}

export function SubmitButton({ children, pendingText = "Saving…", className }: { children: ReactNode; pendingText?: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={
        className ??
        "inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:brightness-110 disabled:opacity-60"
      }
    >
      {pending ? pendingText : children}
    </button>
  );
}

/** Field error for custom inputs (e.g. MediaInput) placed inside an AdminForm. */
export function FieldError({ name }: { name: string }) {
  const state = useContext(StateContext);
  return <ErrorText id={`f-${name}-err`} error={state.fieldErrors?.[name]} />;
}

/** Echoed value for custom inputs inside an AdminForm. */
export function useEchoedValue(name: string): string | undefined {
  return useContext(StateContext).values?.[name];
}
