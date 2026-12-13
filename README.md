# AMDG MEDIA & TECHNOLOGIES website

The public website and admin panel for **AMDG MEDIA & TECHNOLOGIES** (powered by AMDG Group), built from the "Website Structure & Development Blueprint" (Dec 10).

- **Framework:** Next.js 16 (App Router) with React 19 and TypeScript
- **Styling:** Tailwind CSS v4, with theme colours in `src/app/globals.css`
- **Animation:** Framer Motion, plus a few CSS keyframe animations
- **Hosting:** Vercel. There's no database: admin content and uploads are kept in **Vercel Blob**, or the GitHub repo, or local files (see [Where data is stored](#where-data-is-stored)).
- **Forms:** enquiries and internship applications open the visitor's **WhatsApp or email app**, pre-filled. Nothing is stored on the server.

> **New to the project?** Read [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) first. It records the architecture, the external services, and every email address and contact channel the site uses. [docs/PROJECT_DOC_TEMPLATE.md](docs/PROJECT_DOC_TEMPLATE.md) is the template for the same document in other AMDG repositories.

> **Note:** this project uses a recent Next.js with breaking changes from older versions. For example, `src/proxy.ts` replaces `middleware.ts`, and pages use `"use cache"` / `updateTag` for caching. Before changing framework-level code, read the guides in `node_modules/next/dist/docs/` (see `AGENTS.md`).

---

## Getting started

Requires **Node.js 20+** and npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Make a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type-check |
| `npm run admin:reset -- someone@example.com` | Emergency admin password reset (prints a temporary password) |

Locally you don't need any environment variables. Admin edits are saved to files on disk, and the first time you open `/admin` a temporary Super Admin is created. Its password is written to `.data/initial-admin.txt`.

---

## Project structure

```
src/
├── app/                      Routes (Next.js App Router)
│   ├── layout.tsx            Root <html>, metadata, NEXT_PUBLIC_SITE_URL (system fonts)
│   ├── globals.css           Tailwind theme (accent orange #f28c28), site-wide CSS
│   │                         and keyframe animations
│   ├── (site)/               PUBLIC WEBSITE (route group, no URL prefix)
│   │   ├── layout.tsx        Header, footer, modals, scroll bar, text-appear effect
│   │   ├── page.tsx          Home: intro splash, hero, about, services,
│   │   │                     internships, get in touch
│   │   ├── about/            /about
│   │   ├── services/[slug]/  /services/media-designs, /technologies, /digital-marketing
│   │   ├── works/            /works (portfolio)
│   │   ├── internships/      /internships (courses + application form)
│   │   ├── contact/          /contact (contact cards, enquiry form, map)
│   │   ├── privacy/, terms/  Legal pages
│   ├── admin/                ADMIN PANEL (/admin, sign-in required)
│   │   ├── login/            Sign-in page
│   │   ├── (panel)/          Dashboard, divisions, services, portfolio,
│   │   │                     internships, users, activity log, my account
│   │   └── actions/          Server actions: auth, content, users
│   ├── api/admin/            Image upload + admin media preview routes
│   ├── media/[name]/         Public URL for images uploaded to Vercel Blob
│   ├── robots.ts, sitemap.ts SEO
│   └── icon.png, favicon.ico, apple-icon.png
│
├── components/
│   ├── home/                 Public site building blocks
│   │   ├── SiteHeader.tsx    Top navigation (desktop + phone menu)
│   │   ├── SiteFooter.tsx    Footer: columns, contact info, address and
│   │   │                     registration cards, social icons
│   │   ├── FooterSection.tsx Footer column that folds up on phones
│   │   ├── FooterHeading.tsx Orange dot + heading used in the footer
│   │   ├── IntroSplash.tsx   Opening logo animation (on first open / refresh)
│   │   ├── AnimatedLogo.tsx  The self-drawing AMDG logo
│   │   ├── HomeHero.tsx      Hero with rotating, swipeable phrases
│   │   ├── HomeSections.tsx  Home page sections (about, services, internships, contact)
│   │   ├── DivisionPage.tsx, DivisionServices.tsx   /services/[slug] pages
│   │   ├── ServiceFlashCard.tsx, BenefitFlashCard.tsx, FlashRail.tsx   Flip cards + rails
│   │   └── ContactForm.tsx, ExpandableContactForm.tsx                  Enquiry form
│   ├── internships/          Internship courses + application form
│   ├── works/                Portfolio gallery
│   ├── forms/                Modal forms (enquiry, application, report an issue)
│   ├── admin/                Admin UI kit, forms, navigation, image input
│   ├── ModalProvider.tsx     Site-wide pop-up forms (opened with <ModalButton>)
│   ├── Reveal.tsx            Scroll-in animation wrapper for blocks
│   ├── WordReveal.tsx        Word-by-word heading animation
│   ├── TextAppear.tsx        Site-wide fade-up for paragraphs and lists
│   ├── ScrollText.tsx, ScrollMotion.tsx   Scroll effects + top progress bar
│   ├── LineIcon.tsx          Shared line icons (web, mail, phone, chat, pin)
│   └── SocialIcon.tsx        WhatsApp / Instagram / LinkedIn / Facebook / YouTube icons
│
├── data/                     Fixed site copy (edit text here)
│   ├── home.ts               Brand, email, phone, nav, home page copy,
│   │                         footer links, address, registration, SOCIAL LINKS
│   ├── about.ts              About page copy
│   ├── contactPage.ts        Contact page copy, phone numbers, map query
│   ├── internships.ts        Internship page copy
│   ├── seed.ts               Site settings (email, enquiry types…) used by
│   │                         ModalProvider, privacy and terms pages
│   ├── divisions.ts, works.ts   ORIGINAL content, kept for reference only.
│   │                            The live versions are in content/site.json.
│
├── lib/
│   ├── content.ts            Reads admin-managed content (cached, public pages)
│   ├── admin-data.ts         Reads the latest content for admin pages
│   ├── site-content.ts       Types for content/site.json
│   ├── store.ts              Storage layer: Vercel Blob / GitHub / local disk
│   ├── auth.ts, password.ts  Admin accounts, sessions, roles
│   ├── admin-form.ts, validation.ts   Form parsing and rules
│   ├── uploads.ts            Allowed image types and size limits
│   ├── site-data.ts, types.ts    Typed settings from data/seed.ts
│   └── format.ts, text.ts    Small helpers (telHref, text utilities)
│
└── proxy.ts                  Sends /admin to the login page when there's no
                              session cookie, and adds security headers

content/site.json             Admin-managed content: divisions, services,
                              portfolio projects, internship courses
public/                       Static files: logo, division images, portfolio screenshots
scripts/admin-reset.ts        Emergency admin password reset
```

---

## How content works

There are **two kinds of content**:

1. **Admin-managed** (divisions, services, portfolio projects, internship courses):
   - It's stored in `content/site.json`, or the Blob copy of it.
   - Edit it at **`/admin`**. Don't edit the JSON by hand on a live site.
   - Public pages read it through `src/lib/content.ts`, which caches it and only shows *published* items. The admin pages read the uncached version through `src/lib/admin-data.ts`.
   - Array order is display order. Use the arrows in the admin lists to reorder.

2. **Fixed copy** (headings, paragraphs, contact details, footer, social links):
   - It's in `src/data/*.ts`. Edit the file and redeploy.
   - Contact email and phone: `brand` in `src/data/home.ts`. Also update `seed.ts` → `seedSettings.email`, which the pop-up forms and the privacy and terms pages use.
   - Social links: `footer.social` in `src/data/home.ts`. An entry with an empty `href` is hidden, so to show Facebook or YouTube just fill in the URL.
   - Address and registration: `footer.address` and `footer.registration` in `src/data/home.ts`.

---

## Where data is stored

`src/lib/store.ts` picks one of three modes automatically:

| Mode | When it's used | Content | Admin accounts | Uploaded images | When changes appear |
|---|---|---|---|---|---|
| **Vercel Blob** (production) | `BLOB_READ_WRITE_TOKEN` is set (connect a **Private** Blob store in Vercel → Storage) | Blob `content/site.json` | Blob `private/admin-users.json` | Blob `uploads/<uuid>`, served at `/media/<name>` | Immediately |
| **GitHub** (fallback) | `GITHUB_TOKEN` + `GITHUB_REPO` are set and Blob isn't | Committed to the repo | `content/admin-users.json` (the repo must be private) | `public/uploads/` | After Vercel's rebuild (~1–2 min) |
| **Local** | Neither is set (your computer) | `content/site.json` on disk | `.data/admin-users.json` | `public/uploads/` | Immediately |

Saves are guarded against two admins overwriting each other. If a clash happens, the admin is told to reload and try again.

---

## Environment variables

Set these in **Vercel → Project → Settings → Environment Variables**. For local overrides, use `.env.local`, which git ignores. **Never commit real values.** `.env.example` must only ever contain blank placeholders.

| Variable | Required | Purpose |
|---|---|---|
| `BLOB_READ_WRITE_TOKEN` | Production | Set automatically when a Vercel Blob store is connected. Turns on Blob mode. |
| `SESSION_SECRET` | Production | Long random string (32+ characters) that signs admin sign-in cookies |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First deploy | Create the first Super Admin while no account exists. The password must be changed at first sign-in. |
| `NEXT_PUBLIC_SITE_URL` | Production | Public address, used for the sitemap, robots.txt and social previews |
| `GITHUB_TOKEN`, `GITHUB_REPO`, `GITHUB_BRANCH` | Optional | GitHub storage mode only (fine-grained token with Contents read/write on this repo; `GITHUB_REPO` as `owner/name`) |

---

## Admin panel

- **URL:** `/admin`. Signing in is required, and `src/proxy.ts` redirects anyone without a session to `/admin/login`.
- **Roles:**
  - **Super Admin** can do everything, including managing admin users.
  - **Editor** can only edit site content.
- **Sections:**
  - **Dashboard**
  - **Divisions** (the three service areas and their pages)
  - **Services**
  - **Portfolio** (Our Works)
  - **Internships** (courses)
  - **Users**
  - **Activity** (change log)
  - **My account**
- **Sessions:**
  - Sessions are signed, httpOnly cookies, valid for 3 days.
  - "Sign out all devices" and changing a password end every session.
  - Failed sign-ins are rate-limited.
- **Images:** uploads accept JPG, PNG, WebP, AVIF or GIF, up to 4 MB.
- **Locked out?** Run `npm run admin:reset -- email@example.com`.

---

## Design conventions

- **Theme colour:**
  - The orange accent is `#f28c28`. In Tailwind classes it's `accent`, for example `text-accent`, `bg-accent` and `border-accent`.
  - Hovers on links, buttons and icons are orange site-wide. Keep new UI consistent.
- **Dark palette:** `charcoal`, `card` and `obsidian` (see `@theme` in `globals.css`).
- **Animations:**
  - Use `<Reveal>` for blocks and `<WordReveal>` for headings.
  - Paragraphs and lists fade in automatically via `TextAppear`. Add `data-no-appear` to opt an element out.
  - Respect `prefers-reduced-motion`: every animation here has a reduced-motion fallback.
- **Server components by default:** only add `"use client"` when a component needs state, effects or browser APIs.
- **Mobile:** the footer's Services and Useful Links fold up on phones. Contact, Address and Registration are always shown.

---

## Deployment
1. Before push remember to make repo public.
2. Push to `main`. Vercel builds and deploys automatically.
3. In Vercel, connect a **Private** Blob store (Storage → Blob) and set the environment variables above.
4. After the first deploy, sign in at `/admin` with `ADMIN_EMAIL` / `ADMIN_PASSWORD` and change the password.
5. After push make repo private
6. 
