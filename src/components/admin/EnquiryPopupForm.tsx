"use client";
import { saveEnquiryPopup } from "@/app/admin/actions/content";
import type { EnquiryPopup } from "@/lib/site-content";
import { AdminForm, CheckboxField, Field, SubmitButton, TextArea } from "./FormKit";

export default function EnquiryPopupForm({ popup }: { popup: EnquiryPopup }) {
  return (
    <AdminForm action={saveEnquiryPopup}>
      <CheckboxField
        name="enabled"
        label="Show the enquiry pop-up on the website"
        defaultChecked={popup.enabled}
        hint="When on, visitors see the card a few seconds after the page loads. Each visitor sees it once per browser session."
      />
      <Field name="title" label="Title" defaultValue={popup.title} placeholder="Need help choosing a service?" />
      <TextArea name="message" label="Message" defaultValue={popup.message} rows={3} placeholder="Tell us what you need and we will get back to you." />
      <Field name="buttonLabel" label="Button label" defaultValue={popup.buttonLabel} placeholder="Send an enquiry" hint="Leave blank to use “Send an enquiry”." />
      <SubmitButton>Save pop-up</SubmitButton>
    </AdminForm>
  );
}
