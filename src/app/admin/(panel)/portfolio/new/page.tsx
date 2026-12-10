import type { Metadata } from "next";
import { ProjectForm } from "@/components/admin/ContentForms";
import { PageHeader } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "New project" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function NewProjectPage() {
  await requireAdmin();
  const c = await getAdminContent();
  return (
    <div className="max-w-3xl">
      <PageHeader title="New project flashcard" back={{ href: "/admin/portfolio", label: "Portfolio" }} />
      <ProjectForm divisions={c.divisions} />
    </div>
  );
}
