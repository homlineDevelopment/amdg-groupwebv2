"use client";
/** Button that opens one of the site modals. Lets server components trigger modals. */
import type { ReactNode } from "react";
import { useModals } from "@/components/ModalProvider";

type ModalButtonProps = { className?: string; children: ReactNode } & (
  | { action: "join" | "issue" }
  | { action: "enquiry"; ventureName?: string }
  | { action: "internship"; title: string; extraQuestions: string }
);

export default function ModalButton(props: ModalButtonProps) {
  const modals = useModals();
  const onClick = () => {
    switch (props.action) {
      case "join":
        return modals.openJoin();
      case "issue":
        return modals.openIssue();
      case "enquiry":
        return modals.openEnquiry(props.ventureName);
      case "internship":
        return modals.openInternship(props.title, props.extraQuestions);
    }
  };
  return (
    <button type="button" onClick={onClick} className={props.className}>
      {props.children}
    </button>
  );
}
