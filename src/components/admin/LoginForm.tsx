"use client";
import { login } from "@/app/admin/actions/auth";
import { AdminForm, Field, SubmitButton } from "./FormKit";

export default function LoginForm() {
  return (
    <AdminForm action={login}>
      <Field name="email" label="Email" type="email" autoComplete="username" required />
      <Field name="password" label="Password" type="password" autoComplete="current-password" required />
      <SubmitButton pendingText="Signing in…" className="w-full rounded-lg bg-accent px-5 py-3 font-semibold text-charcoal transition hover:brightness-110 disabled:opacity-60">
        Sign in
      </SubmitButton>
      <p className="text-xs text-white/45">Forgot your password? Ask a Super Admin to reset it for you.</p>
    </AdminForm>
  );
}
