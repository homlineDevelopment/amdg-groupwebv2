/** Admin users (Super Admin only): list and create. */
import type { Metadata } from "next";
import Link from "next/link";
import { CreateUserForm } from "@/components/admin/UserForms";
import { Badge, Card, Notice, PageHeader, btn } from "@/components/admin/ui";
import { readUsers, requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin users" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function UsersPage({ searchParams }: PageProps<"/admin/users">) {
  const admin = await requireAdmin({ role: "SUPER_ADMIN" });
  const [sp, { data }] = await Promise.all([searchParams, readUsers()]);

  return (
    <>
      <PageHeader title="Admin users" description="People who can sign in to this admin panel, and what they can do." />
      {sp.deleted && <Notice tone="success">User removed.</Notice>}
      {sp.self && <Notice tone="error">You can&apos;t remove your own account.</Notice>}
      {sp.last && <Notice tone="error">There must always be at least one active Super Admin.</Notice>}

      <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
        <ul className="space-y-2">
          {data.users.map((u) => (
            <li key={u.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-card/50 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {u.name} {u.id === admin.id && <span className="text-sm font-normal text-white/45">(you)</span>}
                </p>
                <p className="truncate text-sm text-white/50">{u.email}</p>
              </div>
              <Badge tone={u.role === "SUPER_ADMIN" ? "orange" : "blue"}>{u.role === "SUPER_ADMIN" ? "Super Admin" : "Editor"}</Badge>
              {!u.active && <Badge tone="red">Disabled</Badge>}
              {u.mustChangePassword && <Badge>Must set password</Badge>}
              <Link href={`/admin/users/${u.id}`} className={btn.secondary}>
                Manage
              </Link>
            </li>
          ))}
        </ul>
        <Card>
          <h2 className="mb-4 font-bold">Add an admin</h2>
          <CreateUserForm />
        </Card>
      </div>
    </>
  );
}
