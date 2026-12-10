import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteService } from "@/app/admin/actions/content";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { ServiceForm } from "@/components/admin/ContentForms";
import { Card, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Edit service" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function EditServicePage({ params, searchParams }: PageProps<"/admin/services/[id]">) {
  await requireAdmin();
  const [{ id }, sp, c] = await Promise.all([params, searchParams, getAdminContent()]);
  const division = c.divisions.find((d) => d.services.some((s) => s.id === id));
  const service = division?.services.find((s) => s.id === id);
  if (!division || !service) notFound();

  return (
    <div className="max-w-3xl">
      <PageHeader
        title={service.name}
        back={{ href: `/admin/services?division=${division.id}`, label: "Services" }}
        actions={
          <a href={`/services/${division.slug}`} target="_blank" rel="noopener" className={btn.secondary}>
            View on website ↗
          </a>
        }
      />
      {sp.created && <Notice tone="success">Service flashcard created.</Notice>}
      <ServiceForm service={service} divisionId={division.id} divisions={c.divisions} />

      <Card className="mt-10 border-red-500/30">
        <h2 className="font-bold text-red-300">Delete service</h2>
        <p className="mt-1 text-sm text-white/60">Removes the flashcard from the website. To hide it temporarily, untick “Published” instead.</p>
        <form action={deleteService} className="mt-4">
          <input type="hidden" name="id" value={service.id} />
          <ConfirmButton message={`Delete “${service.name}”? This cannot be undone.`} className={btn.danger}>
            Delete service
          </ConfirmButton>
        </form>
      </Card>
    </div>
  );
}
