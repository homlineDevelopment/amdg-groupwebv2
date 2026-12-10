import type { Metadata } from "next";
import { ServiceForm } from "@/components/admin/ContentForms";
import { EmptyState, PageHeader } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "New service" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function NewServicePage({ searchParams }: PageProps<"/admin/services/new">) {
  await requireAdmin();
  const [sp, c] = await Promise.all([searchParams, getAdminContent()]);
  return (
    <div className="max-w-3xl">
      <PageHeader title="New service flashcard" back={{ href: "/admin/services", label: "Services" }} />
      {c.divisions.length === 0 ? (
        <EmptyState>Create a division first.</EmptyState>
      ) : (
        <ServiceForm divisions={c.divisions} divisionId={typeof sp.division === "string" ? sp.division : undefined} />
      )}
    </div>
  );
}
