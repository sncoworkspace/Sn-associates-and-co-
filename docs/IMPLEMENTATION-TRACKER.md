# Implementation tracker

Updated: 17 December 2026. Status labels: Done, In progress, Blocked, Planned.

| Item | Status | Evidence / next action |
| --- | --- | --- |
| Preserve current source in GitHub | Done | Branch `codex/m01-pre-migration-2026-12-17`, commit `c0fd440` pushed; local ZIP archives and ignored environment files excluded |
| Inspect frontend, backend, routes, forms, SEO and deployment | Done | `EXISTING-WEBSITE-AUDIT.md` |
| Prepare Cloudflare architecture | Done | `CLOUDFLARE-ARCHITECTURE.md` |
| Verify live Netlify base directory, DNS and production behavior | Blocked | Requires read-only dashboard access; no production change in M01 |
| Verify production schema and record counts | Blocked | Requires read-only database export/inventory; no records changed |
| Inventory service data conflicts and D1 mapping | Done | `M02-DATA-MAPPING.md`; public `professional_services` reads differ from admin `services` writes |
| Create local Wrangler Worker and D1 migrations | Done | Local Worker and migration checks passed; see `sn-associates-&-co/worker/README.md` |
| Create Cloudflare Free D1 resource | Done | Empty `sn-associates-m02` created in management account; no remote schema or records imported |
| Verify local Worker API | Done | Local migration, service/category reads, valid and invalid lead submissions, API 404 and SPA fallback checked; Worker type check and asset build passed |
| Review dependency advisories | In progress | `npm audit` on 17 Dec 2026 reports 24 advisories: 3 critical, 14 high, 6 moderate, 1 low; triage before deployment |
| Reconcile production services and import data | Blocked | Read-only live schema/export and conflict resolution required; no production records touched |
| Verify Cloudflare account inventory | Done | Browser check on 17 Dec 2026: account has no domains, Workers/Pages projects, or D1 databases; Free plan dashboard shows 100,000 Worker requests/day and D1 quota panel |
| Verify Netlify site dashboard | Blocked | Browser reached sign-in page; account session unavailable, so build base directory remains unverified |
| Remove frontend AI key exposure and harden lead endpoint | Planned | Security work before deployment |
| Confirm Worker compatibility of payment/email/Drive SDKs | Planned | Local runtime tests |
| Cutover and rollback rehearsal | Planned | M07, after explicit deployment authorization |

## M01 acceptance

Source saved to GitHub; four documents added under `docs/`; development branch separate from `main`; no DNS, Netlify, production database or production deployment changes. No live system assertions are made from source inspection alone.
