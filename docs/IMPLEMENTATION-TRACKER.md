# Implementation tracker

Updated: 17 December 2026. Status labels: Done, In progress, Blocked, Planned.

| Item | Status | Evidence / next action |
| --- | --- | --- |
| Preserve current source in GitHub | Done | Branch `codex/m01-pre-migration-2026-12-17`, commit `c0fd440` pushed; local ZIP archives and ignored environment files excluded |
| Inspect frontend, backend, routes, forms, SEO and deployment | Done | `EXISTING-WEBSITE-AUDIT.md` |
| Prepare Cloudflare architecture | Done | `CLOUDFLARE-ARCHITECTURE.md` |
| Verify live Netlify base directory, DNS and production behavior | Blocked | Requires read-only dashboard access; no production change in M01 |
| Verify production schema and record counts | Blocked | Requires read-only database export/inventory; no records changed |
| Inventory service data conflicts and D1 mapping | Planned | M02 |
| Create local Wrangler Worker and D1 migrations | Planned | M02 |
| Remove frontend AI key exposure and harden lead endpoint | Planned | Security work before deployment |
| Confirm Worker compatibility of payment/email/Drive SDKs | Planned | Local runtime tests |
| Cutover and rollback rehearsal | Planned | M07, after explicit deployment authorization |

## M01 acceptance

Source saved to GitHub; four documents added under `docs/`; development branch separate from `main`; no DNS, Netlify, production database or production deployment changes. No live system assertions are made from source inspection alone.
