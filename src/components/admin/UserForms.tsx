"use client";
/** Admin user forms (Super Admin) and the change-password form (everyone). */
import { changePassword } from "@/app/admin/actions/auth";
import { createUser, resetUserPassword, updateUser } from "@/app/admin/actions/users";
import { AdminForm, CheckboxField, Field, SelectField, SubmitButton } from "./FormKit";

const ROLES = [
  { value: "EDITOR", label: "Editor: manage content and inbox" },
  { value: "SUPER_ADMIN", label: "Super Admin: everything, incl. users & activity log" },
];

export function CreateUserForm() {
  return (
    <AdminForm action={createUser}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Name" required />
        <Field name="email" label="Email" type="email" required />
      </div>
      <SelectField name="role" label="Role" required defaultValue="EDITOR" options={ROLES} />
      <SubmitButton pendingText="Creating…">Create admin</SubmitButton>
    </AdminForm>
  );
}

export function EditUserForm({ user }: { user: { id: string; name: string; role: string; active: boolean } }) {
  return (
    <AdminForm action={updateUser}>
      <input type="hidden" name="id" value={user.id} />
      <Field name="name" label="Name" defaultValue={user.name} required />
      <SelectField name="role" label="Role" required defaultValue={user.role} options={ROLES} />
      <CheckboxField name="active" label="Account active" defaultChecked={user.active} hint="Disabled accounts can't sign in and are signed out immediately." />
      <SubmitButton>Save</SubmitButton>
    </AdminForm>
  );
}

export function ResetPasswordForm({ id, name }: { id: string; name: string }) {
  return (
    <AdminForm action={resetUserPassword}>
      <input type="hidden" name="id" value={id} />
      <p className="text-sm text-white/60">
        Creates a new temporary password for {name}, signs them out everywhere, and makes them choose a new password at their next sign-in.
      </p>
      <SubmitButton pendingText="Resetting…" className="rounded-lg border border-accent/60 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/10">
        Reset password
      </SubmitButton>
    </AdminForm>
  );
}

export function ChangePasswordForm() {
  return (
    <AdminForm action={changePassword}>
      <Field name="currentPassword" label="Current password" type="password" autoComplete="current-password" required />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="newPassword" label="New password" type="password" autoComplete="new-password" required hint="At least 10 characters, with letters and a number." />
        <Field name="confirmPassword" label="Repeat new password" type="password" autoComplete="new-password" required />
      </div>
      <SubmitButton>Change password</SubmitButton>
    </AdminForm>
  );
}
