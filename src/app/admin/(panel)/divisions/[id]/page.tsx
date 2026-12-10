import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteDivision } from "@/app/admin/actions/content";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { DivisionForm } from "@/components/admin/ContentForms";
import { Card, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Edit division" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function EditDivisionPage({ params, searchParams }: PageProps<"/admin/divisions/[id]">) {
  const admin = await requireAdmin();
  const [{ id }, sp, c] = await Promise.all([params, searchParams, getAdminContent()]);
  const division = c.divisions.find((d) => d.id === id);
  if (!division) notFound();

  return (
    <div className="max-w-3xl">
      <PageHeader
        title={division.name}
        back={{ href: "/admin/divisions", label: "Service divisions" }}
        actions={
          <>
            <Link href={`/admin/services?division=${division.id}`} className={btn.secondary}>
              Manage its services
            </Link>
            <a href={`/services/${division.slug}`} target="_blank" rel="noopener" className={btn.secondary}>
              View page ↗
            </a>
          </>
        }
      />
      {sp.created && <Notice tone="success">Division created. Add its services next.</Notice>}
      <DivisionForm division={division} />

      {admin.role === "SUPER_ADMIN" && (
        <Card className="mt-10 border-red-500/30">
          <h2 className="font-bold text-red-300">Delete division</h2>
          <p className="mt-1 text-sm text-white/60">Deletes this division and all of its services. Portfolio projects are kept but lose their division.</p>
          <form action={deleteDivision} className="mt-4">
            <input type="hidden" name="id" value={division.id} />
            <ConfirmButton message={`Delete “${division.name}” and all its services? This cannot be undone.`} className={btn.danger}>
              Delete division
            </ConfirmButton>
          </form>
        </Card>
      )}
    </div>
  );
}
