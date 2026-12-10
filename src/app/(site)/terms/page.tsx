/** Terms & Conditions. Placeholder wording: have it reviewed before relying on it. */
import type { Metadata } from "next";
import { siteData } from "@/lib/site-data";

export const metadata: Metadata = { title: "Terms & Conditions | AMDG Group" };

export default function TermsPage() {
  const email = siteData.settings.email;
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-20 text-white/75 sm:px-6">
      <h1 className="text-4xl font-extrabold text-white">Terms &amp; Conditions</h1>
      <p>
        By using this website you agree to these terms. The content is provided for general information about AMDG Group and
        its ventures and may change without notice.
      </p>
      <h2 className="text-2xl font-bold text-white">Use of the site</h2>
      <p>
        You may browse and share links to this site. You may not copy its content, branding or imagery for commercial use
        without written permission.
      </p>
      <h2 className="text-2xl font-bold text-white">External links</h2>
      <p>Links to venture websites and other external sites are provided for convenience. We are not responsible for their content.</p>
      <h2 className="text-2xl font-bold text-white">Applications and enquiries</h2>
      <p>
        Submitting an application or enquiry does not guarantee an internship, role or service. Information you send is used
        as described in our Privacy Policy.
      </p>
      <h2 className="text-2xl font-bold text-white">Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a className="text-accent underline" href={`mailto:${email}`}>
          {email}
        </a>
        .
      </p>
    </article>
  );
}
