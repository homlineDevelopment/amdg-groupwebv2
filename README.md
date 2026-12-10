# AMDG Group Website

Next.js (App Router) + TypeScript + Tailwind CSS website for AMDG Group, built from the website brief (Dec 2026).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
```

## Structure

- `src/data/content.ts`: all site text and lists (the single place to edit content).
- `src/app/page.tsx`: homepage, sections in brief order.
- `src/components/`: section components (server components) and shared UI.
- `src/components/forms/`: client forms (enquiry, report an issue, join our team).
- `src/lib/validation.ts`: form rules shared by client and server.
- `src/lib/submit.ts`: client helper that posts to the API.
- `src/app/api/enquiries/route.ts`: `POST /api/enquiries` with body `{ kind, payload }`.

## Not yet built (from the brief)

- Storage for enquiries, applications, and issue reports (the route validates but does not persist yet; see TODO in the route).
- Email notifications.
- Admin dashboard and secure admin login.
- Services detail pages, and team and internship records managed from the admin.
- Real images (founder photo, business image with low opacity, service images).
- Final contact details (`phone` and `email` in `src/data/content.ts` are placeholders).
