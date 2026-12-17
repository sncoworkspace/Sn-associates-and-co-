# Existing website audit — M01

Date: 17 December 2026. Scope: repository inspection only; production and live data were not queried. **Verified** means visible in source. Infrastructure ownership and current deployment are **user confirmed**, not independently checked.

## Repository and deployment

- GitHub origin: `sncoworkspace/Sn-associates-and-co-`; original branch `main` was one commit ahead of `origin/main` with 51 changed or untracked entries. Preserved on `codex/m01-pre-migration-2026-12-17`, commit `c0fd440`, pushed to origin. Two ZIP archives remain local and untracked; their contents were not reviewed or uploaded because archives may contain credentials or data. `.env`, `.env.local`, and `server/.env` are ignored and were not uploaded.
- There are **two application trees**: a smaller Vite/React prototype at repository root and the fuller site in `sn-associates-&-co/`. The nested project has the Netlify configuration and is the migration target. This designation is an inference from files; confirm the Netlify base directory in the dashboard before cutover.
- Nested frontend: React 19, React Router 7, Vite 6, TypeScript/TSX, Tailwind CSS 4, CSS and HTML. Backend: CommonJS JavaScript, Express 4. Dependencies include Supabase JS, Razorpay, Resend, Google GenAI, Recharts, Lucide, react-helmet-async, serverless-http. The root prototype also uses React/Vite/TypeScript and a browser local database.
- Structure: `pages/`, `components/` and `components/admin/`, `services/`, `data/`, `public/`, `server/`, `netlify/functions/`, `api/`, SQL schema files, and build configuration. No Wrangler file or D1 migration exists.
- Netlify: `netlify.toml` builds `dist`, maps `/api/*` to `netlify/functions/api.js`, then rewrites all other paths to `index.html`; `public/_redirects` repeats SPA fallback. `api/index.js` and `vercel.json` are legacy alternative deployment adapters, not evidence of a Vercel production deployment.

## Pages, URLs, services and SEO

- `App.tsx` declares `/`, `/about`, `/services`, `/services/tax`, `/services/audit`, `/services/gst`, `/testimonials`, `/contact`, `/news`, `/blog`, `/store`, `/product/:id`, `/cart`, `/checkout`, `/login`, `/auth/callback`, `/my-learning`, `/book-consultation`, `/resources`, `/order-success`, `/careers`, `/snac-academy`, `/enrollment`, `/reset-password`, `/privacy-policy`, `/terms-of-service`, `/disclaimer`, `/admin`. Unknown paths currently render Home with status 200.
- The tax, audit and GST URLs render the shared `Services.tsx`, not separate page components. `data/serviceData.ts` contains a seeded service catalog across incorporation, registrations, tax/legal, accounting/CFO, digital, and training. It includes duplicate template names; live database values may differ.
- `index.html` has sitewide title/description, canonical to `/`, Open Graph/Twitter tags and LegalService JSON-LD. Home and Services change titles/descriptions with Helmet. Other route-specific canonical and metadata coverage was not found. `public/robots.txt` allows indexing and points to an eight-URL `public/sitemap.xml`, which omits many public routes. SPA client rendering may limit crawler visibility. Preserve URL casing, slugs and redirects; verify live indexed URLs before changing SEO.

## Contact, forms, API, data and admin

- `components/WhatsAppButton.tsx` opens `wa.me` with preset text. `pages/Contact.tsx` has phone, email, map and a form posting to `/api/leads`. `pages/BookConsultation.tsx` and `pages/Enrollment.tsx` contain forms. `services/localDb.ts` has submission methods plus optional Google Sheets and Formspree notifications; contact currently uses the API directly. Chat widget uses Google GenAI from frontend code.
- `server/index.js` exposes authentication, payment/order verification, academy stats/tracking, resource/asset/blog/service/user management, Google Drive CSV fetch, leads, and admin deletion of contact, booking and enrollment records. `netlify/functions/api.js` wraps this Express app. Availability and behavior of live routes remain unverified.
- Database integration is Supabase via `services/supabase.ts`, `services/localDb.ts`, admin components and server service-role client. Referenced tables include `profiles`, `orders`, `blogs`, `services`, `professional_services`, `resources`, `academy_assets`, `academy_analytics`, `contact_submissions`, `consultation_bookings`, `consultation_payments`, `consultants`, `enrollments`, `security_logs`, and `csv_import_logs`; RPCs include `get_public_booked_slots_v2` and asset counters. SQL files provide partial schema evidence, not a verified inventory of production records. Browser localStorage holds cart, site settings, and cached user state.
- `/admin` provides management of products, blogs, services, users, resources, academy assets, forms and analytics. Auth uses Supabase credentials and server HttpOnly cookies, profile roles, refresh and reset flows; some browser components also call Supabase directly. The root prototype has a hardcoded default admin password and plaintext localStorage credentials; do not deploy that prototype.

## Security findings requiring work

1. `vite.config.ts` injects `GEMINI_API_KEY` into browser code; treat that key as exposed if used in a deployed build. Move AI requests behind a server endpoint and rotate any exposed key.
2. `/api/leads` interpolates untrusted form fields into HTML email without escaping, and has no visible rate limiting or bot controls. Add validation, HTML escaping, rate limiting and abuse controls.
3. `server/index.js` Google Drive metadata/CSV routes accept remote URLs; restrict allowed hosts and response sizes to prevent server-side request forgery. Review each admin API for consistent authorization and input validation.
4. Broad SPA fallback returns Home for unknown URLs, creating soft 404s. Global canonical points to Home. Correct while preserving legitimate URLs.
5. Third-party form/email, payment and Google integrations need a data flow and secrets review. The presence of a vendor or configuration does not establish actual production use.

This is a source review, not a penetration test or live vulnerability confirmation.

## Files inspected

Root: `.gitignore`, `package.json`, `vite.config.ts`, `App.tsx` (inventory), Git status/remotes. Nested: `package.json`, `server/package.json`, `App.tsx`, `vite.config.ts`, `netlify.toml`, `public/_redirects`, `public/robots.txt`, `public/sitemap.xml`, `index.html`, `vercel.json`, `api/index.js`, `netlify/functions/api.js`, `server/index.js`, `services/config.ts`, `services/supabase.ts`, `services/localDb.ts`, `services/authService.ts`, `data/serviceData.ts`, `pages/Contact.tsx`; route/form/SEO references across `pages/` and `components/`. Local environment file **names only** were checked; their contents were not read.
