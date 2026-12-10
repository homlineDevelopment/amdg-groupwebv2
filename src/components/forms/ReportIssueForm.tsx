"use client";
/** Footer "Report an Issue" form: Name, Mobile, Issue / Complaint. */
import { validateIssue } from "@/lib/validation";
import EmailForm, { type FieldDef } from "./EmailForm";

const fields: FieldDef[] = [
  { name: "name", label: "Name", required: true, autoComplete: "name" },
  { name: "mobile", label: "Mobile", type: "tel", required: true, autoComplete: "tel" },
  { name: "issue", label: "Your Issue / Complaint", type: "textarea", required: true },
];

export default function ReportIssueForm({ to }: { to: string }) {
  return (
    <EmailForm
      idPrefix="issue"
      to={to}
      fields={fields}
      subject="Issue report from website"
      submitLabel="Submit Report"
      validate={(v) => validateIssue(v).errors}
    />
  );
}
