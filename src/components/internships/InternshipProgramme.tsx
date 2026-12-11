"use client";
/**
 * Internship page body: department flashcards (sideways rail), how applying
 * works, and the application form. "Apply Now" on a card preselects that
 * department in the form and scrolls to it. /internships?department=<id>
 * (or #apply) opens the page at the form.
 *
 * The application is sent to AMDG by WhatsApp or email (the visitor's app opens
 * with it filled in); nothing is stored on a server. Honeypot drops most bots.
 */
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";
import FormField from "@/components/FormField";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import FlashRail from "@/components/home/FlashRail";
import { internshipPage as ip, type Department } from "@/data/internships";
import { brand } from "@/data/home";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

function scrollToApply() {
  document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Department flashcard ---------- */

function DepartmentCard({ dept, index, onApply }: { dept: Department; index: number; onApply: (d: Department) => void }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const face =
    "absolute inset-0 flex flex-col overflow-hidden rounded-2xl border bg-card p-6 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
  const applyBtn = "w-fit rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:brightness-110";

  return (
    <motion.div
      className="relative h-[28rem] [perspective:1200px]"
      animate={reduce ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * -1.3 }}
    >
      <motion.div
        className="relative h-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 14 }}
      >
        {/* Front */}
        <article
          aria-hidden={flipped}
          onClick={() => setFlipped(true)}
          className={`${face} group cursor-pointer border-white/10 transition-colors hover:border-accent/60`}
        >
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-1/4 left-0 w-1/2 -skew-x-12 bg-[linear-gradient(105deg,transparent,rgba(255,255,255,0.16)_45%,rgba(242,140,40,0.28)_50%,transparent_60%)]"
              initial={{ x: "-160%" }}
              animate={{ x: ["-160%", "330%"] }}
              transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 4.5, delay: 0.8 + index * 0.7 }}
            />
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(242,140,40,0.22),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          {dept.image && (
            // Optional course image uploaded in the admin panel
            // eslint-disable-next-line @next/next/no-img-element
            <img src={dept.image} alt="" draggable={false} className="relative -mx-6 -mt-6 mb-5 h-36 w-[calc(100%+3rem)] max-w-none object-cover" />
          )}
          <p className="relative text-xs font-bold tracking-[0.22em] text-accent uppercase">Internship</p>
          <h3 className="relative mt-3 text-2xl leading-snug font-extrabold text-white">{dept.name}</h3>
          <p className={`relative mt-4 flex-1 text-lg leading-relaxed text-white/70 ${dept.image ? "line-clamp-3" : ""}`}>{dept.summary}</p>
          <div className="relative flex items-center justify-between gap-3">
            <button
              type="button"
              tabIndex={flipped ? -1 : 0}
              onClick={(e) => {
                e.stopPropagation();
                onApply(dept);
              }}
              className={applyBtn}
            >
              Apply Now
            </button>
            <button
              type="button"
              tabIndex={flipped ? -1 : 0}
              aria-expanded={flipped}
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(true);
              }}
              className="text-sm font-semibold text-white/80 transition group-hover:text-accent"
            >
              Details →
            </button>
          </div>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition duration-300 group-hover:scale-x-100" />
        </article>

        {/* Back */}
        <article aria-hidden={!flipped} className={`${face} border-accent/50 [transform:rotateY(180deg)]`}>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base leading-snug font-extrabold text-white">{dept.name}</h3>
            <button
              type="button"
              tabIndex={flipped ? 0 : -1}
              onClick={() => setFlipped(false)}
              aria-label="Flip card back"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-accent hover:text-accent"
            >
              ←
            </button>
          </div>
          <div className="mt-3 flex-1 space-y-3 overflow-y-auto pr-1 text-sm">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">You&apos;ll learn</p>
              <ul className="mt-1.5 space-y-1 text-white/80">
                {dept.learn.map((l) => (
                  <li key={l} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">Who can apply</p>
              <p className="mt-1 text-white/75">{dept.eligibility}</p>
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">Helpful skills</p>
              <p className="mt-1 text-white/75">{dept.skills.join(" · ")}</p>
            </div>
          </div>
          <button type="button" tabIndex={flipped ? 0 : -1} onClick={() => onApply(dept)} className={`mt-4 ${applyBtn}`}>
            Apply Now
          </button>
        </article>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Application form ---------- */

type Values = Record<string, string>;

function validate(v: Values): Record<string, string> {
  const e: Record<string, string> = {};
  const t = (k: string) => (v[k] ?? "").trim();
  if (t("name").length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(t("email"))) e.email = "Please enter a valid email.";
  if (!PHONE_RE.test(t("phone"))) e.phone = "Please enter a valid phone number.";
  if (t("college").length < 2) e.college = "Please enter your college or institution.";
  if (t("course").length < 2) e.course = "Please enter your course and year.";
  if (!t("department")) e.department = "Please choose a department.";
  if (!t("mode")) e.mode = "Please choose a mode.";
  if (t("availability").length < 2) e.availability = "Please tell us your duration or availability.";
  if (t("resume") && !/^https?:\/\/\S+$/i.test(t("resume"))) e.resume = "Please enter a full link starting with https://";
  if (t("message").length > 1500) e.message = "Please keep your message under 1500 characters.";
  if (v.consent !== "yes") e.consent = "Please confirm before applying.";
  return e;
}

function ApplicationForm({
  department,
  onDepartmentChange,
  departments,
}: {
  department: string;
  onDepartmentChange: (d: string) => void;
  departments: Department[];
}) {
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<{ channel: "whatsapp" | "email"; href: string } | null>(null);
  const all: Values = { ...values, department };
  const set = (k: string) => (x: string) => {
    if (k === "department") onDepartmentChange(x);
    else setValues((s) => ({ ...s, [k]: x }));
  };

  function submit(channel: "whatsapp" | "email") {
    if (values.company) return; // honeypot
    const found = validate(all);
    setErrors(found);
    if (Object.keys(found).length) return;
    const t = (k: string) => (all[k] ?? "").trim();
    const text = [
      `Internship application – ${brand.name}`,
      "",
      `Full name: ${t("name")}`,
      `Email: ${t("email")}`,
      `Phone: ${t("phone")}`,
      `College / institution: ${t("college")}`,
      `Course and year: ${t("course")}`,
      `Department: ${t("department")}`,
      `Preferred mode: ${t("mode")}`,
      `Duration / availability: ${t("availability")}`,
      `Resume / portfolio: ${t("resume") || "—"}`,
      "",
      t("message") || "(No message)",
    ].join("\n");
    const href =
      channel === "whatsapp"
        ? `https://wa.me/${brand.internshipWhatsapp}?text=${encodeURIComponent(text)}`
        : `mailto:${brand.email}?subject=${encodeURIComponent(`Internship application: ${t("department")} – ${t("name")}`)}&body=${encodeURIComponent(text)}`;
    setSent({ channel, href });
    if (channel === "whatsapp") window.open(href, "_blank", "noopener,noreferrer");
    else window.location.href = href;
  }

  if (sent) {
    return (
      <div role="status" className="rounded-2xl border border-accent/40 bg-accent/10 p-6 sm:p-8">
        <p className="text-xl font-bold text-accent">Application ready: press send</p>
        <p className="mt-2 text-white/80">
          {sent.channel === "whatsapp" ? "WhatsApp" : "Your email app"} should have opened with your application filled in. Press send to deliver it to our team.
        </p>
        <ol className="mt-5 flex flex-wrap gap-2 text-sm">
          {ip.steps.map((s, i) => (
            <li key={s} className={`rounded-full border px-3 py-1 ${i === 0 ? "border-accent bg-accent text-charcoal" : "border-white/15 text-white/60"}`}>
              {s}
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={sent.href}
            target={sent.channel === "whatsapp" ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal hover:brightness-110"
          >
            Open {sent.channel === "whatsapp" ? "WhatsApp" : "email"} again
          </a>
          <button type="button" onClick={() => setSent(null)} className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-accent hover:text-accent">
            Edit application
          </button>
        </div>
      </div>
    );
  }

  const f = (id: string, label: string, extra: Partial<React.ComponentProps<typeof FormField>> = {}) => (
    <FormField id={`app-${id}`} name={id} label={label} value={all[id] ?? ""} error={errors[id]} onChange={set(id)} {...extra} />
  );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit("whatsapp");
      }}
      className="relative space-y-4 rounded-2xl border border-white/10 bg-card p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {f("name", "Full name", { required: true, autoComplete: "name" })}
        {f("email", "Email", { type: "email", required: true, autoComplete: "email" })}
        {f("phone", "Phone number", { type: "tel", required: true, autoComplete: "tel" })}
        {f("college", "College / institution", { required: true, autoComplete: "organization" })}
        {f("course", "Course and year / semester", { required: true })}
        {f("department", "Preferred internship department", { type: "select", required: true, options: departments.map((d) => d.name) })}
        {f("mode", "Preferred mode", { type: "select", required: true, options: ip.modes })}
        {f("availability", "Duration or availability", { required: true })}
      </div>
      {f("resume", "Resume / portfolio link (optional)", { autoComplete: "url" })}
      {f("message", "Message (optional)", { type: "textarea" })}

      <div>
        <label className="flex items-start gap-3 text-sm text-white/80">
          <input
            type="checkbox"
            checked={values.consent === "yes"}
            onChange={(e) => setValues((s) => ({ ...s, consent: e.target.checked ? "yes" : "" }))}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "app-consent-error" : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#f28c28]"
          />
          <span>
            I confirm these details are correct and I understand that applying does not guarantee selection. Internship certificates are subject to
            successful completion.
          </span>
        </label>
        {errors.consent && (
          <p id="app-consent-error" className="mt-1 text-sm text-red-400">
            {errors.consent}
          </p>
        )}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="app-company">Company</label>
        <input id="app-company" tabIndex={-1} autoComplete="off" value={values.company ?? ""} onChange={(e) => setValues((s) => ({ ...s, company: e.target.value }))} />
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button type="submit" className="flex-1 rounded-full bg-accent px-6 py-3.5 font-semibold text-charcoal transition hover:brightness-110">
          Apply on WhatsApp
        </button>
        <button
          type="button"
          onClick={() => submit("email")}
          className="flex-1 rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:border-accent hover:text-accent"
        >
          Apply by Email
        </button>
      </div>
    </form>
  );
}

/* ---------- Page body ---------- */

const noopSubscribe = () => () => {};
/** Department named by ?department=<id> in the URL ("" when none / on the server). */
const readPreset = (departments: Department[]) =>
  departments.find((d) => d.id === new URLSearchParams(window.location.search).get("department"))?.name ?? "";

/** `departments` come from content/site.json (managed in /admin/internships). */
export default function InternshipProgramme({ departments }: { departments: Department[] }) {
  const preset = useSyncExternalStore(noopSubscribe, () => readPreset(departments), () => "");
  const [chosen, setDepartment] = useState<string | null>(null);
  const department = chosen ?? preset;

  useEffect(() => {
    if (readPreset(departments) || window.location.hash === "#apply") requestAnimationFrame(scrollToApply);
  }, [departments]);

  function apply(d: Department) {
    setDepartment(d.name);
    window.history.replaceState(null, "", `/internships?department=${d.id}#apply`);
    scrollToApply();
  }

  return (
    <>
      <section id="departments" className="scroll-mt-20 bg-[#1c1c1c] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">Departments</p>
            <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={"Choose your department"} />
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              {departments.length} departments across creative media, technology and marketing.
            </p>
          </Reveal>
        </div>
        <Reveal variant="left" delay={0.1} className="mt-10">
          <FlashRail label="Internship departments" itemClassName="w-[82vw] sm:w-[23rem]">
            {departments.map((d, i) => (
              <DepartmentCard key={d.id} dept={d} index={i} onApply={apply} />
            ))}
          </FlashRail>
        </Reveal>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">How It Works</p>
            <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={"From application to decision"} />
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {ip.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-card px-3 py-2.5">
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-charcoal">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-tight font-semibold text-white">{s}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="mt-6 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-card px-4 py-3">
                <dt className="text-[0.65rem] font-bold tracking-[0.2em] text-white/50 uppercase">Mode</dt>
                <dd className="mt-1 text-sm text-white/85">{ip.mode}</dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-card px-4 py-3">
                <dt className="text-[0.65rem] font-bold tracking-[0.2em] text-white/50 uppercase">Duration</dt>
                <dd className="mt-1 text-sm text-white/85">{ip.duration}</dd>
              </div>
            </dl>
            <ul className="mt-6 space-y-3">
              {ip.terms.map((t) => (
                <li key={t} className="flex gap-3 text-white/75">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="apply" className="scroll-mt-20 bg-[#1c1c1c] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
          <Reveal variant="left">
            <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">Apply Now</p>
            <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={"Internship application"} />
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Fill in the form. It opens WhatsApp or your email app with your application filled in, ready for you to send.
            </p>
            {department && (
              <p className="mt-6 inline-flex rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
                Applying for: {department}
              </p>
            )}
          </Reveal>
          <Reveal variant="right" delay={0.1}>
            <ApplicationForm department={department} onDepartmentChange={setDepartment} departments={departments} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
