/** Privacy Policy. Placeholder wording: have it reviewed before relying on it. */
import type { Metadata } from "next";
import { siteData } from "@/lib/site-data";

export const metadata: Metadata = { title: "Privacy Policy | AMDG Group" };

export default function PrivacyPage() {
  const email = siteData.settings.email;
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-20 text-white/75 sm:px-6">
      <h1 className="text-4xl font-extrabold text-white">Privacy Policy</h1>
      <p>
        This website does not run a database or user accounts. The forms on this site (enquiry, Join Our Team, internship
        applications and issue reports) open your own email app with a prefilled message addressed to AMDG Group. Nothing is
        sent until you press send in your email app.
      </p>
      <h2 className="text-2xl font-bold text-white">What we receive</h2>
      <p>
        If you send us an email, we receive the details you included, such as your name, contact details and message. We use
        them only to respond to you and to review applications.
      </p>
      <h2 className="text-2xl font-bold text-white">Cookies and analytics</h2>
      <p>This site does not set tracking cookies of its own.</p>
      <h2 className="text-2xl font-bold text-white">Contact</h2>
      <p>
        For questions about your data, write to{" "}
        <a className="text-accent underline" href={`mailto:${email}`}>
          {email}
        </a>
        .
      </p>
    </article>
  );
}
