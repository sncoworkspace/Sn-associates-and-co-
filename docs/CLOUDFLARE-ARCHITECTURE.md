# Cloudflare architecture proposal — M01

## Existing architecture

Hostinger registered domain → Netlify static Vite assets and SPA rewrites → Netlify function wrapping Express → Supabase database/auth; browser code also talks directly to Supabase. Resend, Razorpay, Formspree, Google Sheets, Maps, Google GenAI and Google Drive appear in source. Which integrations are active in production is unverified.

## Proposed architecture

Keep `snassociatesandco.com` and existing public paths. Use one Cloudflare Worker with Static Assets for `dist`, SPA fallback for browser routes, and Worker-first `/api/*` requests. Bind a D1 database to the Worker. Run validation, authorization, payments, enquiries and outbound integrations in Worker handlers. Keep secrets in Worker secret bindings. No additional subdomain is required for the production site; use local development for M02 until a cutover is approved.

Cloudflare documents Worker Static Assets, SPA fallback and selective Worker-first routing, plus D1 bindings: [Static Assets](https://developers.cloudflare.com/workers/static-assets/), [configuration](https://developers.cloudflare.com/workers/wrangler/configuration/). Static asset requests are free and unlimited, while Worker requests count against the plan quota and may return 429 once the free limit is exceeded: [billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/). Confirm current D1 and Worker limits at implementation time: [D1 limits](https://developers.cloudflare.com/d1/platform/limits/), [Workers limits](https://developers.cloudflare.com/workers/platform/limits/).

## Migration requirements and compatibility

- Preserve React/Vite static build and most UI components. Replace Netlify rewrites/functions with Wrangler asset and Worker routing. BrowserRouter needs SPA fallback; `/api/*` must never fall through to `index.html`.
- Rewrite Express/Node request handling for Workers Fetch API, or prove compatibility with a focused prototype before choosing an adapter. `serverless-http`, Node listening, Node `crypto`, cookie handling, and SDK runtime behavior require tests. Avoid assuming that existing Express code runs unchanged.
- Replace Supabase client/database/auth calls in both server and browser. Map all table structures, data types, foreign keys, RPCs, policies and storage before importing to D1. Keep the existing system online until data reconciliation is complete.
- Payment webhook/signature verification, Resend, Google GenAI and Drive fetches must be tested in Worker runtime. Assess vendor free tiers separately; the Cloudflare plan alone does not cover external vendors.

## Database and central service architecture for M02

Start with a canonical service catalog and enquiries. Proposed D1 tables: `services` (stable ID, slug, category, name, description, active, display order, timestamps), `service_categories`, `enquiries` (source, service ID, contact details, status, consent and timestamps), and `schema_migrations`. Add bookings, users, orders, payments, academy, resources, blogs and audit logs only after a full source schema/data inventory. Use unique slugs, foreign keys, indexes on public lookup and admin status/date, and idempotent migrations. Define one authoritative source for services; seed data is currently duplicated and may diverge from Supabase. Import only after export, counts/checksums, field mapping and dry run. No records are to be deleted.

## SEO and security

Inventory live URLs and Search Console data before cutover. Keep exact public paths and status codes, route-specific canonical/meta/schema, robots and complete sitemap. Add explicit 404 responses for unknown routes. Test redirects and deep links. Avoid moving the apex domain until equivalent staging checks pass.

Server-side session validation and role checks must guard admin and write APIs. Use HttpOnly Secure SameSite cookies, CSRF protection where cookies authenticate mutations, input schemas, output escaping, rate limits and bot protection for forms, allowlists for remote fetches, and prepared D1 statements. Restrict CORS, log without personal data or secrets, and back up D1 exports before migrations. Remove frontend secret injection. Define retention and access for enquiry data.

## Cutover and rollback

Prepare and test locally; then verify a nonproduction Worker without introducing a new domain name into public site architecture. Preserve Netlify deploy and DNS records. A later approved cutover updates the existing apex routing only after content/API/data parity, payment tests, SEO checks, and a final data delta sync. Rollback reverts routing to the preserved Netlify deployment and reconciles writes received during the Cloudflare window. DNS/Netlify changes are outside M01.
