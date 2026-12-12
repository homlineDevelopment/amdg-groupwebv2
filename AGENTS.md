# AGENTS.md: AMDG MEDIA & TECHNOLOGIES website

Instructions for AI coding agents (and a quick brief for humans). Read `PROJECT_OVERVIEW.md` for the architecture, services and emails, and `README.md` for setup and the folder map.

## Hard rules

- **Never commit secrets.** No tokens, passwords, `SESSION_SECRET`, `.env*` or `.data/`. `.env.example` must hold blank placeholders only, and a developer's local copy may contain real values, so **never stage it** (`git add` specific files, not `-A`).
- **Don't push unless asked.** Commit locally and stop. A push to `main` triggers a Vercel rebuild of the live site. Before any push, scan the outgoing diff for secrets.
- **Commit messages:** `feat:` or `fix:` (or `docs:`, `chore:`, `refactor:`) plus a plain description.
- **The repository is private and must stay private.**
- **No database and no new external services** without the owners' agreement. Storage is Vercel Blob, with GitHub and local-disk fallbacks (`src/lib/store.ts`). Forms open the visitor's WhatsApp or email app. The server never receives or stores enquiries.
- **Keep the public design as it is** unless asked. Don't change the header menu (`SiteHeader`) or footer menus on your own.

## Before you finish a change

```bash
npx tsc --noEmit      # type-check
npx eslint <changed files>
```

Then load the affected pages (`npm run dev`, http://localhost:3000). There is no test suite, so say plainly when something was not checked in a browser.

## Where things live

- Fixed site copy and contact details: `src/data/*.ts` (`home.ts` holds the brand, email, phones, footer and social links). Change the contact email in **both** `home.ts` and `seed.ts`.
- Divisions, services, portfolio and internship courses are **admin-managed** (`content/site.json`, edited at `/admin`). Don't hand-edit it on a live site.
- If you change an email, phone number, service, environment variable or the architecture, **update `PROJECT_OVERVIEW.md`** in the same commit.

## Conventions

- Theme orange is `accent` (`#f28c28`). Hovers on links, buttons and icons are orange site-wide. Use `text-accent`, `bg-accent` and `border-accent`, not new hard-coded colours.
- Server components by default. Add `"use client"` only for state, effects or browser APIs.
- Respect `prefers-reduced-motion` in every animation. Use `<Reveal>` for blocks and `<WordReveal>` for headings. Paragraphs and lists fade in through `TextAppear`, and `data-no-appear` opts an element out.
- Reuse shared pieces before adding new ones: `LineIcon`, `FooterHeading`, `telHref` (`src/lib/format.ts`).
- Don't add dead code. Delete what you replace.
- This is Windows with Git Bash and PowerShell. Use forward slashes and quote paths such as `src/app/(site)/...`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
