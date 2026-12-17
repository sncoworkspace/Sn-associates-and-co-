# M02 local Worker prototype

This Worker is a local implementation slice. It is **not** a replacement for the existing Netlify API yet. An empty Free-plan D1 database named `sn-associates-m02` was created in the management Cloudflare account on 17 December 2026; its ID is in `wrangler.jsonc`. No schema or live data has been written to that remote database. There is no deploy script or production route in `wrangler.jsonc`.

From `sn-associates-&-co/`, run:

```powershell
npm install
npm run build:worker
npm run d1:migrate:local
node node_modules/wrangler/bin/wrangler.js d1 execute sn-associates-m02 --local --file worker/fixtures/local.sql
npm run worker:dev
```

The direct Node invocation avoids an npm Windows shim issue caused by `&` in this project's folder name. Local Wrangler may load existing `.env` files into the local process; this Worker does not read them. Do not commit them.

Implemented routes: `GET /api/service-categories`, `GET /api/services`, `POST /api/leads`. Other `/api/*` paths return 404, while non-API paths are served as static assets with SPA fallback. The lead endpoint stores locally in D1 but does not yet send email. Existing Netlify functionality remains authoritative for production. The public site currently reads `professional_services` while its admin API writes `services`; the D1 `services` table is the planned canonical catalog, pending a read-only production data inventory and conflict resolution.

`public/_redirects` remains for Netlify. `build:worker` writes `dist/.assetsignore` to exclude that file from Cloudflare's upload. Cloudflare SPA fallback is configured in `wrangler.jsonc`.
