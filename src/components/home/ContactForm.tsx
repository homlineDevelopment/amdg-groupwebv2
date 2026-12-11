"use client";
/**
 * Homepage enquiry form: Name, Email, Mobile Number, Enquiry For, Your Message.
 * Validates in the browser, then sends the enquiry to AMDG either by WhatsApp
 * or by email (the visitor's app opens with the message filled in). A hidden
 * honeypot field drops most bot submissions.
 */
import { useState } from "react";
import FormField from "@/components/FormField";
import { brand, contact } from "@/data/home";
import { validateEnquiry, type FieldErrors } from "@/lib/validation";

type Channel = "whatsapp" | "email";

const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

interface ContactFormProps {
  /** Unique prefix for field ids when more than one form can be on a page. */
  idPrefix?: string;
  /** Preselects "Enquiry For" (must be one of contact.enquiryOptions). */
  defaultEnquiry?: string;
  /** The specific service being asked about; added to the message. */
  service?: string;
}

export default function ContactForm({ idPrefix = "home", defaultEnquiry = "", service }: ContactFormProps = {}) {
  const [values, setValues] = useState<Record<string, string>>({ enquiryType: defaultEnquiry });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sentVia, setSentVia] = useState<{ channel: Channel; href: string } | null>(null);

  const set = (name: string) => (v: string) => setValues((prev) => ({ ...prev, [name]: v }));

  function submit(channel: Channel) {
    if (values.company) return; // honeypot filled: silently ignore
    const { data, errors: found } = validateEnquiry(values);
    if (!PHONE_RE.test(values.phone?.trim() ?? "")) found.phone = "Please enter a valid mobile number.";
    setErrors(found);
    if (!data || Object.keys(found).length) return;

    const lines = [
      `New enquiry from the ${brand.name} website`,
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Mobile Number: ${data.phone}`,
      `Enquiry For: ${data.enquiryType}`,
      ...(service ? [`Service: ${service}`] : []),
      "",
      data.message,
    ];
    const text = lines.join("\n");
    const href =
      channel === "whatsapp"
        ? `https://wa.me/${data.enquiryType === "Internship" ? brand.internshipWhatsapp : brand.whatsapp}?text=${encodeURIComponent(text)}`
        : `mailto:${brand.email}?subject=${encodeURIComponent(`Website enquiry: ${service ?? data.enquiryType}`)}&body=${encodeURIComponent(text)}`;

    setSentVia({ channel, href });
    if (channel === "whatsapp") window.open(href, "_blank", "noopener,noreferrer");
    else window.location.href = href;
  }

  if (sentVia) {
    return (
      <div role="status" className="rounded-2xl border border-accent/40 bg-accent/10 p-6">
        <p className="text-lg font-semibold text-accent">Almost done: press send</p>
        <p className="mt-2 text-white/80">
          {sentVia.channel === "whatsapp"
            ? "WhatsApp should have opened with your enquiry ready. Press send to deliver it to our team."
            : "Your email app should have opened with your enquiry ready. Press send to deliver it to our team."}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={sentVia.href}
            target={sentVia.channel === "whatsapp" ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal hover:brightness-110"
          >
            Open {sentVia.channel === "whatsapp" ? "WhatsApp" : "email"} again
          </a>
          <button
            type="button"
            onClick={() => setSentVia(null)}
            className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
          >
            Edit enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit("whatsapp");
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id={`${idPrefix}-name`} name="name" label="Name" required autoComplete="name" value={values.name ?? ""} error={errors.name} onChange={set("name")} />
        <FormField id={`${idPrefix}-email`} name="email" label="Email" type="email" required autoComplete="email" value={values.email ?? ""} error={errors.email} onChange={set("email")} />
        <FormField id={`${idPrefix}-phone`} name="phone" label="Mobile Number" type="tel" required autoComplete="tel" value={values.phone ?? ""} error={errors.phone} onChange={set("phone")} />
        <FormField
          id={`${idPrefix}-enquiry`}
          name="enquiryType"
          label="Enquiry For"
          type="select"
          required
          options={contact.enquiryOptions}
          value={values.enquiryType ?? ""}
          error={errors.enquiryType}
          onChange={set("enquiryType")}
        />
      </div>
      <FormField id={`${idPrefix}-message`} name="message" label="Your Message" type="textarea" required value={values.message ?? ""} error={errors.message} onChange={set("message")} />

      {/* Honeypot: hidden from people, often filled by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${idPrefix}-company`}>Company</label>
        <input id={`${idPrefix}-company`} name="company" tabIndex={-1} autoComplete="off" value={values.company ?? ""} onChange={(e) => set("company")(e.target.value)} />
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button type="submit" className="flex-1 rounded-full bg-accent px-6 py-3.5 font-semibold text-charcoal transition hover:brightness-110">
          Submit via WhatsApp
        </button>
        <button
          type="button"
          onClick={() => submit("email")}
          className="flex-1 rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:border-accent hover:text-accent"
        >
          Submit via Email
        </button>
      </div>
    </form>
  );
}
