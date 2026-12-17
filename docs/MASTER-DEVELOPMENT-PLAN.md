# SN Associates & Co — Digital Growth 2027

## Scope and constraints

Existing main domain `snassociatesandco.com`; Hostinger registrar; Netlify current hosting; Cloudflare Workers Static Assets and D1 target; Cloudflare Free plan first. Do not introduce another subdomain, paid infrastructure, production DNS changes or production deployment in this module. Management account: `snco.workspace@gmail.com`. Hosting/registrar details are user confirmed; dashboard state is not independently verified.

## Milestones

| Module | Deliverable | Exit criteria |
| --- | --- | --- |
| M01 | Source snapshot, audit, architecture and tracker | GitHub branch backed up; gaps and risks recorded; no production change |
| M02 | Central Database and Service Architecture | D1 schema/migrations for categories, services and enquiries; canonical service data mapping; local Worker API; tests and import plan |
| M03 | Authentication and admin architecture | Role model, session migration design, guarded APIs; no dependence on Supabase for new paths |
| M04 | Forms, bookings and integrations | Validated lead/booking workflows, notifications, abuse controls, parity checks |
| M05 | Commerce, academy, content | Payment integrity, orders, resources, content and data migration with reconciliation |
| M06 | SEO, accessibility and performance | URL parity, metadata, sitemap, 404s, Core Web Vitals and accessibility checks |
| M07 | Cutover readiness | Full regression, data export and restore rehearsal, rollback drill; separate approval for production change |

## Testing strategy

For each module: TypeScript/build checks, Worker local integration tests, D1 migration up/down or forward recovery checks, authorization and input validation tests, and browser smoke tests. Before cutover: compare old/new route responses, forms, admin roles, payment signature cases, sitemap, robots, canonical tags, analytics and mobile layout; perform data row counts and sample checks; measure Worker/D1 free-tier usage. Do not run destructive tests against production data.

## M02 entry checklist

1. Identify the active Netlify base directory and obtain a read-only schema/export inventory from the existing Supabase project through approved access; do not expose credentials in issues or commits.
2. Enumerate every direct Supabase call and RPC, then agree on the canonical service fields and stable slugs before D1 schema implementation.
3. Create Wrangler configuration and local D1 migrations only on this development branch. Keep all services and enquiry APIs on the existing main domain paths.
4. Produce a mapping from current `professional_services` and `services` plus seed templates to D1; mark duplicate names and conflicting IDs for review.
5. Implement a local Worker API for read-only service listing first, then validated enquiries, with test fixtures and no production data mutation.

## Rollback point

The pre-M01 source snapshot is Git commit `c0fd440` on `codex/m01-pre-migration-2026-12-17`; original `main` remains untouched. Existing Netlify deployment stays as operational rollback until a future cutover is separately approved. A Git commit is a source rollback, not a database backup.
