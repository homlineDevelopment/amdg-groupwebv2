# Project overview: AMDG MEDIA & TECHNOLOGIES website

This file is for **future developers and maintainers**. It records the architecture, the external services, and every email address and contact channel the project uses, so the implementation can be understood without asking the original team. For setup and folder-by-folder detail, see [README.md](README.md).

*Last reviewed: December 2026. Update this file whenever a service, email address or contact channel changes.*

---

## 1. Summary

| | |
|---|---|
| **Product** | Public marketing website + admin panel for **AMDG MEDIA & TECHNOLOGIES**, a division of AMDG Group of Companies |
| **Purpose** | Show the three divisions (Media & Designs, Technologies, Digital Marketing), the portfolio and internships, and collect enquiries and internship applications |
| **Stack** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion |
| **Hosting** | Vercel |
| **Database** | **None**, by design. No external database should be added without agreement from the owners. |
| **Repository** | GitHub: `homlineDevelopment/amdg-groupwebv2` (**must be private**, see [section 8](#8-repository-and-access-rules)) |
| **Public site languages** | English |

---

## 2. Architecture

```
                         ┌─────────────────────────────────────────────┐
   Visitor's browser ───►│  Vercel  (Next.js 16 app, server + static)  │
                         │                                             │
                         │  Public pages  /, /about, /services/*,      │
                         │                /works, /internships,        │
                         │                /contact, /privacy, /terms   │
                         │  Admin panel   /admin/*  (sign-in required) │
                         │  Routes        /media/<name>, /api/admin/*  │
                         └───────┬─────────────────────┬───────────────┘
                                 │ reads / writes      │ reads at build
                                 ▼                     ▼
                    ┌─────────────────────────┐   ┌────────────────────┐
                    │  Vercel Blob (PRIVATE)  │   │  Files in the repo │
                    │  content/site.json      │   │  src/data/*.ts     │
                    │  private/admin-users    │   │  content/site.json │
                    │  private/activity       │   │  (starting copy)   │
                    │  uploads/<uuid>.<ext>   │   └────────────────────┘
                    └─────────────────────────┘

   Enquiry / application forms ──► open the visitor's WhatsApp or email app,
   pre-filled. The server never receives or stores them.
```

**Key points**

1. **Two kinds of content.**
   - *Admin-managed* (divisions, services, portfolio, internship courses, staff details shown in "Our Team" on the About page, and the enquiry pop-up) lives in `content/site.json`, edited at `/admin`. Staff records hold personal data (date of birth, phone, email, address) that is never sent to the public site: only name, photo and designation are published. In GitHub mode that data sits in the repo, so the repo must stay private. The enquiry pop-up is a card that opens the enquiry form a few seconds after a visit; it is off until an admin turns it on at `/admin/enquiry-popup`, and shows once per browser session.
   - *Fixed copy* (headings, contact details, footer, social links) lives in `src/data/*.ts` and changes with a code deploy.
2. **Storage has three modes**, chosen automatically in `src/lib/store.ts`: Vercel Blob (production), GitHub commits (fallback) and local disk (development). Details in the README.
3. **Caching.** Public pages read content through `src/lib/content.ts` with `"use cache"`. Saving in the admin refreshes the cache, so Blob and local changes appear immediately.
4. **Auth.** Admin sign-in uses signed, httpOnly cookies (HMAC-SHA256 with `SESSION_SECRET`). `src/proxy.ts` is only an optimistic gate. The real checks happen in every admin page and action (`src/lib/auth.ts`). Roles: Super Admin and Editor.
5. **No server-side email or messaging.** See [section 4](#4-emails-phone-numbers-and-contact-channels).

---

## 3. External services and accounts

| Service | What it is used for | Where it's configured | Cost / notes |
|---|---|---|---|
| **Vercel** | Hosting, builds, deploy on push to `main` | Vercel project connected to the GitHub repo | Check the plan: private organisation repos may need a paid Vercel plan |
| **Vercel Blob** | Admin-edited content, admin accounts, activity log, uploaded images and the visitor counter (daily page-view totals in `analytics/visits-YYYY-MM.json`) | Vercel → Project → Storage. Creates `BLOB_READ_WRITE_TOKEN`. The store must be **Private**. | Images are served to the public through `/media/<name>` |
| **GitHub** | Source code. Optional storage mode (admin saves become commits) | `GITHUB_TOKEN`, `GITHUB_REPO`, `GITHUB_BRANCH` (only if Blob is not connected) | Repository **must be private** |
| **WhatsApp click-to-chat** (`wa.me`) | Sends enquiries and internship applications | Numbers in `src/data/home.ts` (`brand`) | No account or API. It opens the visitor's WhatsApp. |
| **`mailto:` links** | Email version of the same forms | Address in `src/data/home.ts` (`brand.email`) | No account or API. It opens the visitor's email app. |
| **Google Maps embed** | Map on `/contact` | `mapQuery` in `src/data/contactPage.ts` | No API key. |
| **Social profiles** | Instagram and LinkedIn links (Facebook and YouTube are blank for now) | `footer.social` in `src/data/home.ts` | Entries with an empty `href` are hidden |
| **Accessibility widget** | Floating toolbar for text size, contrast, colours, reading aids, big cursor and dyslexia font, on the public site only | Loaded by `src/app/(site)/layout.tsx`. Copy in `public/a11y-widget/` (vendored from `github.com/Jerit-Baiju/a11y-widget` at commit `b042f4a`, MIT, licence in `LICENSE.txt`). Font self-hosted in `public/a11y-widget/fonts/`. | No network requests. The upstream "summarize" feature, AI alt-text upload and analytics ping were removed on purpose: they sent visitors' page content to third parties. Upstream updates are not pulled automatically: copy and re-apply the removals by hand. |

**Not used** (so nobody goes looking for them): no database, no email-sending service (SMTP, SendGrid and similar), no analytics or tracking scripts, no payment provider, no CMS.

---

## 4. Emails, phone numbers and contact channels

### Email addresses

| Address | Role | Where it is set in the code |
|---|---|---|
| **groupamdg.india@gmail.com** | The **public contact email** and the **recipient of every email enquiry and internship application**. Shown in the footer, home page, Contact page, privacy and terms pages. | `brand.email` in `src/data/home.ts`. Also `seedSettings.email` in `src/data/seed.ts`, which feeds the pop-up forms and the privacy and terms pages. **Change both together.** |
| **`ADMIN_EMAIL`** (environment variable) | Email of the **first Super Admin**, created at the first deploy while no account exists. The password (`ADMIN_PASSWORD`) must be changed at first sign-in. | Vercel environment variables, **not stored in the repo**. At the time of writing, the development setup used `homline.development@gmail.com`. Confirm the live value in Vercel. |
| `admin@amdg.local` | A placeholder admin used **only on a developer's own computer** when no environment variables are set. Its password is written to `.data/initial-admin.txt`. | `bootstrapFirstAdmin()` in `src/lib/auth.ts`. It never exists in production. |

Other admin and editor accounts are created in `/admin/users` and stored in the admin-users file (hashed passwords), not in the code.

### Phone and WhatsApp numbers

| Number | Used for | Where |
|---|---|---|
| **+91 62822 68453** | The **general WhatsApp** number: chat buttons and every non-internship enquiry | `brand.whatsapp` / `brand.whatsappDisplay` |
| **+91 85905 27277** | The **main phone number** shown in the footer and on the contact page. It is also the **WhatsApp number for internship enquiries only**. | `brand.phone`, `brand.internshipWhatsapp` |

Both numbers are also listed on the Contact page (`src/data/contactPage.ts`).

### How enquiries flow

1. A visitor fills in a form (home page, Contact page, service page, internships page).
2. They choose **WhatsApp** or **Email**.
3. The site builds a pre-filled message and opens `wa.me/<number>?text=…` or `mailto:groupamdg.india@gmail.com?subject=…&body=…`.
4. The visitor presses send in their own app. **Nothing is stored or sent by the website.** If someone closes the app without sending, no enquiry exists.
5. On WhatsApp, enquiries marked **Internship** go to the internship number and all others go to the general number. Email always goes to `brand.email`.

---

## 5. Environment variables

Real values live **only in Vercel** (Project → Settings → Environment Variables) or in a developer's own `.env.local`, never in git. `.env.example` must contain blank placeholders only.

| Variable | Needed in | Purpose |
|---|---|---|
| `BLOB_READ_WRITE_TOKEN` | Production | Connects the Vercel Blob store (set automatically when the store is connected) |
| `SESSION_SECRET` | Production | Signs admin sign-in cookies. Must be 32+ random characters. Changing it signs every admin out. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First deploy | Creates the first Super Admin |
| `NEXT_PUBLIC_SITE_URL` | Production | Public address for sitemap, robots.txt and social previews |
| `GITHUB_TOKEN`, `GITHUB_REPO`, `GITHUB_BRANCH` | Optional | GitHub storage mode only |

If a secret is ever committed or pasted anywhere public, **revoke and replace it immediately**.

---

## 6. Where to change things

| I want to change… | Edit |
|---|---|
| Contact email, phone, WhatsApp numbers | `brand` in `src/data/home.ts`, plus `seedSettings` in `src/data/seed.ts` |
| Footer address, registration number, useful links, social links | `footer` in `src/data/home.ts` |
| Home, About, Contact and Internships page text | `src/data/home.ts`, `about.ts`, `contactPage.ts`, `internships.ts` |
| Divisions, services, portfolio projects, internship courses, staff details | The admin panel at `/admin` (not the files) |
| Enquiry pop-up: on or off, title, message, button | The admin panel at `/admin/enquiry-popup` (`enquiryPopup` in `content/site.json`) |
| Visitor counter (page views today, week, month, year, and a search by date range of up to 366 days) | The admin panel at `/admin/visits`. Counted by `/api/visit` (`src/lib/analytics.ts`). Needs Vercel Blob: GitHub-only mode can't count, because each save would be a commit. Only daily totals are stored, no IP address, cookie or page. Visitors with Do Not Track on are not counted. |
| Theme colours | `@theme` block in `src/app/globals.css` (orange accent `#f28c28`) |
| Add or remove an admin | `/admin/users` (Super Admin only) |
| Lost admin access | `npm run admin:reset -- email@example.com` |

---

## 7. Known gaps and notes

- Facebook and YouTube links are not set yet (their icons stay hidden until `footer.social` has a URL).
- The "Buy & Sell Portal" link in the footer is marked *coming soon* and has no address.
- `NEXT_PUBLIC_SITE_URL` in `.env.example` is a placeholder. Set the real domain in Vercel.
- `src/data/divisions.ts` and `src/data/works.ts` are the **original content kept for reference**. The live data comes from `content/site.json`.
- The header comment in `src/data/seed.ts` still mentions a database; the project has none.
- The Udyam (MSME) registration number is `UDYAM-KL-08-0112237` (`footer.registration`).

### Ownership details to fill in

These aren't recorded anywhere in the code. Add them here so the next person knows who to ask.

| Item | Value |
|---|---|
| Vercel account / team that owns the project | *to be filled in* |
| Domain name and registrar | *to be filled in* |
| Who receives mail at groupamdg.india@gmail.com | *to be filled in* |
| Vercel Blob store name | *to be filled in* |
| Primary technical contact | *to be filled in* |

---

## 8. Repository and access rules

- **All AMDG repositories must be private.** This one stores admin account data in GitHub mode and its history must not be public.
- Never commit secrets: tokens, passwords, `SESSION_SECRET`, `.env` files or `.data/`. `.gitignore` already excludes them. `.env.example` stays blank.
- Before pushing, check the outgoing diff for secrets.
- Pushing to `main` triggers a Vercel rebuild of the live site.
- Commit messages use `feat:` for features and `fix:` for bug fixes, followed by a plain description.
- Keep this file and the README up to date in every pull request that changes an email address, service, environment variable or the architecture.
