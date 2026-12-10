"use client";
/** Submit button that asks for confirmation first (deletes, resets). */
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

export default function ConfirmButton({ message, children, className }: { message: string; children: ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={className}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {pending ? "Working…" : children}
    </button>
  );
}
