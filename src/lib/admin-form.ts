/** Shared shapes and helpers for admin forms and their server actions. */

export interface FormState {
  ok?: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
  /** Submitted values, echoed back so fields keep what was typed after an error. */
  values?: Record<string, string>;
  /** Shown once, e.g. a generated temporary password. */
  secret?: string;
}

export const initialFormState: FormState = {};

export function fdString(fd: FormData, key: string, max = 5000): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export function fdBool(fd: FormData, key: string): boolean {
  const v = fd.get(key);
  return v === "on" || v === "true" || v === "1";
}

/** Echo every plain text field back (never passwords). */
export function fdValues(fd: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of fd.entries()) {
    if (typeof v === "string" && !k.startsWith("$") && !/password/i.test(k)) out[k] = v;
  }
  return out;
}

export function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "item"
  );
}

export function isHttpUrl(v: string): boolean {
  return /^https?:\/\/[^\s]+$/i.test(v);
}

/** Uploaded media: absolute http(s) URLs (Vercel Blob) or local /uploads/ paths. */
export function isMediaUrl(v: string): boolean {
  return isHttpUrl(v) || /^\/(uploads|works|images)\/[\w./-]+$/.test(v);
}
