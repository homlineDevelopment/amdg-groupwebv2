"use client";
/** Create/edit forms for divisions, services (flashcards), projects and internship courses. */
import { saveDepartment, saveDivision, saveProject, saveService, saveStaff } from "@/app/admin/actions/content";
import { ENQUIRY_OPTIONS, type DepartmentItem, type DivisionItem, type ProjectItem, type ServiceItem, type StaffItem } from "@/lib/site-content";
import { AdminForm, CheckboxField, Field, SelectField, SubmitButton, TextArea } from "./FormKit";
import MediaInput from "./MediaInput";

type DivisionOption = { id: string; slug: string; name: string };

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-5 rounded-2xl border border-white/10 bg-card/40 p-5 sm:p-6">
      <legend className="px-2 text-sm font-bold tracking-wide text-accent">{title}</legend>
      {children}
    </fieldset>
  );
}

export function DivisionForm({ division }: { division?: DivisionItem }) {
  return (
    <AdminForm action={saveDivision}>
      {division && <input type="hidden" name="id" value={division.id} />}
      <Section title="Division (homepage flashcard)">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="name" label="Division name" defaultValue={division?.name} required placeholder="AMDG MEDIA & DESIGNS" />
          <Field name="navLabel" label="Short name (filters)" defaultValue={division?.navLabel} placeholder="Media & Designs" />
        </div>
        <Field
          name="slug"
          label="Web address"
          defaultValue={division?.slug}
          hint="The page is /services/<this>. Leave empty to create it from the name. Changing it breaks old links."
        />
        <TextArea name="pillars" label="Focus words" defaultValue={division?.pillars.join("\n")} rows={4} hint="One per line, e.g. Creative / Media / Design / Production." />
        <Field name="tagline" label="Tagline" defaultValue={division?.tagline} />
        <TextArea name="summary" label="Flashcard text (homepage)" defaultValue={division?.summary} rows={3} />
        <MediaInput
          name="image"
          label="Division image (optional)"
          aspect={4 / 3}
          initial={division?.image ? [division.image] : []}
          hint="Shown at the top of the homepage flashcard and beside the heading on the division page. JPG, PNG, WebP, AVIF or GIF, up to 4 MB."
        />
      </Section>
      <Section title="Division page">
        <TextArea name="intro" label="Introduction" defaultValue={division?.intro.join("\n\n")} rows={6} hint="Separate paragraphs with a blank line." />
        <Field name="closing" label="Closing quote (optional)" defaultValue={division?.closing} />
      </Section>
      <CheckboxField name="published" label="Published" defaultChecked={division?.published ?? true} hint="Hidden divisions and their services disappear from the website." />
      <SubmitButton>{division ? "Save changes" : "Create division"}</SubmitButton>
    </AdminForm>
  );
}

export function ServiceForm({ service, divisionId, divisions }: { service?: ServiceItem; divisionId?: string; divisions: DivisionOption[] }) {
  return (
    <AdminForm action={saveService}>
      {service && <input type="hidden" name="id" value={service.id} />}
      <Section title="Flashcard front">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="name" label="Service name" defaultValue={service?.name} required />
          <SelectField name="divisionId" label="Division" required defaultValue={divisionId} options={divisions.map((d) => ({ value: d.id, label: d.name }))} />
        </div>
        <TextArea name="summary" label="Short summary" defaultValue={service?.summary} rows={2} />
        <MediaInput name="image" label="Image (optional)" aspect={16 / 10} initial={service?.image ? [service.image] : []} />
      </Section>
      <Section title="Flashcard back">
        <TextArea name="description" label="Details (optional)" defaultValue={service?.description} rows={3} />
        <TextArea name="features" label="What's included" defaultValue={service?.features.join("\n")} rows={5} hint="One per line." />
        <SelectField
          name="enquiryType"
          label="“Enquiry For” option chosen when someone presses Send Enquiry"
          defaultValue={service?.enquiryType ?? "Other Enquiries"}
          options={ENQUIRY_OPTIONS.map((v) => ({ value: v, label: v }))}
        />
      </Section>
      <CheckboxField name="published" label="Published" defaultChecked={service?.published ?? true} hint="Unpublished services are hidden from the website." />
      <SubmitButton>{service ? "Save changes" : "Create service"}</SubmitButton>
    </AdminForm>
  );
}

export function ProjectForm({ project, divisions }: { project?: ProjectItem; divisions: DivisionOption[] }) {
  return (
    <AdminForm action={saveProject}>
      {project && <input type="hidden" name="id" value={project.id} />}
      <Section title="Project">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="title" label="Project title" defaultValue={project?.title} required />
          <SelectField
            name="division"
            label="Department / division"
            defaultValue={project?.division ?? ""}
            placeholder="No division"
            options={divisions.map((d) => ({ value: d.slug, label: d.name }))}
          />
          <Field name="projectType" label="Project type" defaultValue={project?.projectType} placeholder="Business website" />
          <Field name="liveUrl" label="Live website link (optional)" type="url" defaultValue={project?.liveUrl} placeholder="https://" />
        </div>
        <TextArea name="summary" label="Short summary" defaultValue={project?.summary} rows={2} />
        <TextArea name="description" label="Project description (optional)" defaultValue={project?.description} rows={4} />
        <TextArea name="tags" label="Tools / tags" defaultValue={project?.tags.join("\n")} rows={3} hint="One per line, e.g. Next.js." />
      </Section>
      <Section title="Images, videos & links">
        <MediaInput
          name="images"
          label="Images"
          multiple
          aspect={16 / 9}
          initial={project?.images ?? []}
          hint="The first image is the flashcard picture. Each picture is cropped to 16:9. JPG, PNG, WebP, AVIF or GIF, up to 4 MB each."
        />
        <TextArea name="videos" label="Video links (optional)" defaultValue={project?.videos.join("\n")} rows={2} hint="One per line, e.g. a YouTube or Instagram video link." />
        <TextArea
          name="links"
          label="Other external links (optional)"
          defaultValue={project?.links.map((l) => `${l.label} | ${l.url}`).join("\n")}
          rows={3}
          hint="One per line: “Label | https://link”."
        />
      </Section>
      <CheckboxField name="published" label="Published" defaultChecked={project?.published ?? true} hint="Unpublished projects are hidden from Our Works." />
      <SubmitButton>{project ? "Save changes" : "Create project"}</SubmitButton>
    </AdminForm>
  );
}

export function DepartmentForm({ department }: { department?: DepartmentItem }) {
  return (
    <AdminForm action={saveDepartment}>
      {department && <input type="hidden" name="id" value={department.id} />}
      <Section title="Internship course (flashcard)">
        <Field name="name" label="Name" defaultValue={department?.name} required placeholder="Website Development" />
        <Field name="slug" label="Web address key" defaultValue={department?.slug} hint="Used in /internships?department=<this>. Leave empty to create it from the name." />
        <TextArea name="summary" label="Short summary (front of the flashcard)" defaultValue={department?.summary} rows={2} />
        <TextArea name="learn" label="What you'll learn" defaultValue={department?.learn.join("\n")} rows={5} hint="One per line." />
        <TextArea name="eligibility" label="Who can apply" defaultValue={department?.eligibility} rows={2} />
        <TextArea name="skills" label="Helpful skills" defaultValue={department?.skills.join("\n")} rows={3} hint="One per line." />
        <MediaInput
          name="image"
          label="Flashcard image (optional)"
          aspect={16 / 9}
          initial={department?.image ? [department.image] : []}
          hint="Shown at the top of the course flashcard. JPG, PNG, WebP, AVIF or GIF, up to 4 MB."
        />
      </Section>
      <CheckboxField name="published" label="Published (open for applications)" defaultChecked={department?.published ?? true} />
      <SubmitButton>{department ? "Save changes" : "Create course"}</SubmitButton>
    </AdminForm>
  );
}

export function StaffForm({ staff }: { staff?: StaffItem }) {
  return (
    <AdminForm action={saveStaff}>
      {staff && <input type="hidden" name="id" value={staff.id} />}
      <Section title="Staff member">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="name" label="Full name" defaultValue={staff?.name} required />
          <Field name="designation" label="Designation" defaultValue={staff?.designation} required placeholder="Web Developer" />
        </div>
        <MediaInput
          name="image"
          label="Photo (optional)"
          aspect={3 / 4}
          exactFormat
          initial={staff?.image ? [staff.image] : []}
          hint="Must be portrait 3:4 (for example 354 × 472 px). The whole photo shows on the About page. JPG, PNG, WebP, AVIF or GIF, up to 4 MB."
        />
      </Section>
      <Section title="Personal details (admin only, not shown on the website)">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="dateOfBirth" label="Date of birth" type="date" defaultValue={staff?.dateOfBirth} />
          <Field name="phone" label="Phone" type="tel" defaultValue={staff?.phone} />
          <Field name="email" label="Email" type="email" defaultValue={staff?.email} />
        </div>
        <TextArea name="address" label="Address" defaultValue={staff?.address} rows={3} />
      </Section>
      <CheckboxField name="published" label="Show on website" defaultChecked={staff?.published ?? false} hint="Only staff with this ticked appear on the About page. Everyone else stays hidden." />
      <SubmitButton>{staff ? "Save changes" : "Add staff member"}</SubmitButton>
    </AdminForm>
  );
}
