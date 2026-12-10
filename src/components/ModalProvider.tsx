"use client";
/**
 * Site-wide modal host. Any client component can call useModals() to open the
 * Join Our Team form, an internship application, a service enquiry, or the
 * Report an Issue form. Uses the native <dialog> element (focus trap and Esc
 * handling come from the browser).
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { InternshipApplicationForm, JoinTeamForm } from "@/components/forms/ApplicationForm";
import ReportIssueForm from "@/components/forms/ReportIssueForm";

type ModalState =
  | { kind: "join" }
  | { kind: "issue" }
  | { kind: "enquiry"; ventureName?: string }
  | { kind: "internship"; title: string; extraQuestions: string };

interface ModalApi {
  openJoin: () => void;
  openIssue: () => void;
  openEnquiry: (ventureName?: string) => void;
  openInternship: (title: string, extraQuestions: string) => void;
}

const ModalContext = createContext<ModalApi | null>(null);

export function useModals(): ModalApi {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModals must be used inside <ModalProvider>");
  return ctx;
}

const titles: Record<ModalState["kind"], string> = {
  join: "Join Our Team",
  issue: "Report an Issue",
  enquiry: "Send an Enquiry",
  internship: "Apply for Internship",
};

export default function ModalProvider({
  children,
  email,
  enquiryTypes,
}: {
  children: ReactNode;
  email: string;
  enquiryTypes: string;
}) {
  const [modal, setModal] = useState<ModalState | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modal && !dialog.open) dialog.showModal();
    if (!modal && dialog.open) dialog.close();
  }, [modal]);

  const close = useCallback(() => setModal(null), []);

  const api = useMemo<ModalApi>(
    () => ({
      openJoin: () => setModal({ kind: "join" }),
      openIssue: () => setModal({ kind: "issue" }),
      openEnquiry: (ventureName) => setModal({ kind: "enquiry", ventureName }),
      openInternship: (title, extraQuestions) => setModal({ kind: "internship", title, extraQuestions }),
    }),
    [],
  );

  return (
    <ModalContext.Provider value={api}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        aria-labelledby="modal-title"
        className="m-auto w-[min(34rem,calc(100vw-2rem))] max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-charcoal p-0 text-white shadow-2xl"
      >
        {modal && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2 id="modal-title" className="text-2xl font-bold">
                {titles[modal.kind]}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="rounded-full px-2 text-2xl leading-none text-white/60 transition hover:text-accent"
              >
                ×
              </button>
            </div>
            {modal.kind === "internship" && <p className="mt-1 text-sm text-accent">{modal.title}</p>}
            {modal.kind === "enquiry" && modal.ventureName && <p className="mt-1 text-sm text-accent">{modal.ventureName}</p>}
            <div className="mt-6">
              {modal.kind === "join" && <JoinTeamForm to={email} />}
              {modal.kind === "issue" && <ReportIssueForm to={email} />}
              {modal.kind === "enquiry" && (
                <EnquiryForm to={email} enquiryTypes={enquiryTypes} ventureName={modal.ventureName} idPrefix="modal-enquiry" />
              )}
              {modal.kind === "internship" && (
                <InternshipApplicationForm to={email} title={modal.title} extraQuestions={modal.extraQuestions} />
              )}
            </div>
          </div>
        )}
      </dialog>
    </ModalContext.Provider>
  );
}
