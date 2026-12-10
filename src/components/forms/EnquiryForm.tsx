"use client";
/** Contact / service enquiry form: Name, Email, Phone, Enquiry Type, Message. */
import { lines } from "@/lib/text";
import { validateEnquiry } from "@/lib/validation";
import EmailForm, { type FieldDef } from "./EmailForm";

interface EnquiryFormProps {
  to: string;
  /** One enquiry type per line. */
  enquiryTypes: string;
  /** Preselects an enquiry type / adds context when opened from a venture page. */
  ventureName?: string;
  idPrefix?: string;
}

export default function EnquiryForm({ to, enquiryTypes, ventureName, idPrefix = "enquiry" }: EnquiryFormProps) {
  const fields: FieldDef[] = [
    { name: "name", label: "Name", required: true, autoComplete: "name" },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel" },
    { name: "enquiryType", label: "Enquiry Type", type: "select", options: lines(enquiryTypes), required: true },
    { name: "message", label: "Message", type: "textarea", required: true },
  ];
  return (
    <EmailForm
      idPrefix={idPrefix}
      to={to}
      fields={fields}
      subject={ventureName ? `Enquiry: ${ventureName}` : "Website enquiry"}
      context={ventureName ? [`Regarding: ${ventureName}`] : []}
      submitLabel="Send Enquiry"
      validate={(v) => validateEnquiry(v).errors}
    />
  );
}
