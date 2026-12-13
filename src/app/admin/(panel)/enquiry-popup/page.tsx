/** Enquiry pop-up: turn the visitor card on or off and edit its text. */
import type { Metadata } from "next";
import EnquiryPopupForm from "@/components/admin/EnquiryPopupForm";
import { Card, Notice, PageHeader } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Enquiry pop-up" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function EnquiryPopupPage() {
  await requireAdmin();
  const content = await getAdminContent();
  const popup = content.enquiryPopup;

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="Enquiry pop-up" description="A small card that invites visitors to send an enquiry. Turn it on or off here." />
      <Notice tone={popup.enabled ? "success" : "info"}>
        {popup.enabled ? "The pop-up is on and visible to visitors." : "The pop-up is off. Visitors do not see it."}
      </Notice>
      <Card>
        <EnquiryPopupForm popup={popup} />
      </Card>
    </div>
  );
}
