import type { Metadata } from "next";
import { DivisionForm } from "@/components/admin/ContentForms";
import { PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "New division" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function NewDivisionPage() {
  await requireAdmin();
  return (
    <div className="max-w-3xl">
      <PageHeader title="New division" back={{ href: "/admin/divisions", label: "Service divisions" }} />
      <DivisionForm />
    </div>
  );
}
