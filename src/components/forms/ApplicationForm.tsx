"use client";
/**
 * "Join Our Team" form and internship application form. They share the same
 * personal fields; the internship variant adds the posting's title and any extra
 * questions defined for it.
 */
import { lines } from "@/lib/text";
import { validateApplication } from "@/lib/validation";
import EmailForm, { type FieldDef } from "./EmailForm";

const personal: FieldDef[] = [
  { name: "name", label: "Name", required: true, autoComplete: "name" },
  { name: "address", label: "Address", type: "textarea", required: true, autoComplete: "street-address" },
  { name: "mobile", label: "Mobile Number", type: "tel", required: true, autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "qualification", label: "Qualification", required: true },
  { name: "dateOfBirth", label: "Date of Birth", type: "date", required: true, autoComplete: "bday" },
  { name: "district", label: "District", required: true },
  { name: "skills", label: "Skills you have", type: "textarea", required: true },
];

export function JoinTeamForm({ to }: { to: string }) {
  return (
    <EmailForm
      idPrefix="join"
      to={to}
      fields={personal}
      subject="Join Our Team application"
      submitLabel="Submit Application"
      validate={(v) => validateApplication(v).errors}
    />
  );
}

export function InternshipApplicationForm({
  to,
  title,
  extraQuestions,
}: {
  to: string;
  title: string;
  extraQuestions: string;
}) {
  const extra: FieldDef[] = lines(extraQuestions).map((q, i) => ({ name: `q${i}`, label: q, type: "textarea" }));
  return (
    <EmailForm
      idPrefix="intern"
      to={to}
      fields={[...personal, ...extra]}
      subject={`Internship application: ${title}`}
      context={[`Internship: ${title}`]}
      submitLabel="Apply Now"
      validate={(v) => validateApplication(v).errors}
    />
  );
}
