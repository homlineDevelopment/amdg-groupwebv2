/** Admin sign-in page. */
import type { Metadata } from "next";
import Image from "next/image";
import LoginForm from "@/components/admin/LoginForm";
import { brand } from "@/data/home";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(50%_40%_at_50%_30%,rgba(242,140,40,0.15),transparent_70%)] px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Image src={brand.logo} alt="" width={96} height={58} priority className="h-auto w-20" />
          <h1 className="mt-5 text-xl font-extrabold tracking-[0.12em]">
            AMDG <span className="text-accent">MEDIA</span> &amp; TECHNOLOGIES
          </h1>
          <p className="mt-1 text-sm text-white/55">Admin panel</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-card/70 p-6 shadow-2xl">
          <LoginForm />
        </div>
        <p className="mt-6 text-center text-xs text-white/40">For authorised AMDG staff only. Sign-in attempts are logged.</p>
      </div>
    </main>
  );
}
