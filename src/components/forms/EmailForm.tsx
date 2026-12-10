"use client";
/**
 * Generic front-end-only form. Validates in the browser, then opens the
 * visitor's email app with a prefilled message to AMDG Group (mailto:).
 * There is no server: nothing is stored or sent until the visitor sends the email.
 */
import { useState } from "react";
import FormField from "@/components/FormField";
import type { FieldErrors } from "@/lib/validation";

export interface FieldDef {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  autoComplete?: string;
}

interface EmailFormProps {
  idPrefix: string;
  fields: FieldDef[];
  to: string;
  subject: string;
  submitLabel: string;
  /** Extra lines placed above the field values in the email (e.g. internship title). */
  context?: string[];
  validate: (values: Record<string, string>) => FieldErrors;
  /** Called after the email app has been opened. */
  onDone?: () => void;
}

export function buildMailto(to: string, subject: string, bodyLines: string[]): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}

export default function EmailForm({ idPrefix, fields, to, subject, submitLabel, context = [], validate, onDone }: EmailFormProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [href, setHref] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    const lines = [
      ...context,
      ...(context.length ? [""] : []),
      ...fields.map((f) => `${f.label}: ${values[f.name]?.trim() ?? ""}`),
    ];
    const url = buildMailto(to, subject, lines);
    setHref(url);
    window.location.href = url;
    onDone?.();
  }

  if (href) {
    return (
      <div role="status" className="rounded-xl border border-accent/40 bg-accent/10 p-5 text-white">
        <p className="font-semibold text-accent">Almost done: send the email</p>
        <p className="mt-2 text-sm text-white/80">
          Your email app should have opened with your message ready. Press send to deliver it. If nothing opened, use the
          button below or write to{" "}
          <a className="underline" href={`mailto:${to}`}>
            {to}
          </a>
          .
        </p>
        <a
          href={href}
          className="mt-4 inline-block rounded-full bg-accent px-5 py-2 text-sm font-semibold text-obsidian hover:brightness-110"
        >
          Open email again
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {fields.map((f) => (
        <FormField
          key={f.name}
          id={`${idPrefix}-${f.name}`}
          name={f.name}
          label={f.label}
          type={f.type}
          options={f.options}
          required={f.required}
          autoComplete={f.autoComplete}
          value={values[f.name] ?? ""}
          error={errors[f.name]}
          onChange={(v) => setValues((prev) => ({ ...prev, [f.name]: v }))}
        />
      ))}
      <button
        type="submit"
        className="w-full rounded-full bg-accent px-6 py-3 font-semibold text-obsidian transition hover:brightness-110"
      >
        {submitLabel}
      </button>
    </form>
  );
}
