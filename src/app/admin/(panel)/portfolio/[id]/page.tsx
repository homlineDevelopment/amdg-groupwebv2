import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteProject } from "@/app/admin/actions/content";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { ProjectForm } from "@/components/admin/ContentForms";
import { Card, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Edit project" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function EditProjectPage({ params, searchParams }: PageProps<"/admin/portfolio/[id]">) {
  await requireAdmin();
  const [{ id }, sp, c] = await Promise.all([params, searchParams, getAdminContent()]);
  const project = c.projects.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <div className="max-w-3xl">
      <PageHeader
        title={project.title}
        back={{ href: "/admin/portfolio", label: "Portfolio" }}
        actions={
          <a href="/works" target="_blank" rel="noopener" className={btn.secondary}>
            View Our Works ↗
          </a>
        }
      />
      {sp.created && <Notice tone="success">Project flashcard created.</Notice>}
      <ProjectForm project={project} divisions={c.divisions} />

      <Card className="mt-10 border-red-500/30">
        <h2 className="font-bold text-red-300">Delete project</h2>
        <p className="mt-1 text-sm text-white/60">Removes it from Our Works. To hide it temporarily, untick “Published” instead.</p>
        <form action={deleteProject} className="mt-4">
          <input type="hidden" name="id" value={project.id} />
          <ConfirmButton message={`Delete “${project.title}”? This cannot be undone.`} className={btn.danger}>
            Delete project
          </ConfirmButton>
        </form>
      </Card>
    </div>
  );
}
