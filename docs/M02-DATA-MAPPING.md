# M02 data and service mapping

Source review: 17 December 2026. **Verified** below means present in repository code or SQL, not confirmed in the live Supabase database. No live data or credentials were accessed.

## Service catalog: current paths and conflict

`services/localDb.ts` reads `professional_services` joined to `service_resources`, falls back to `fallbackServices` when the query fails or returns no rows, and appends fallback services missing by case-insensitive name. `seedServices()` inserts `productionServiceTemplates` into `professional_services`. `types.ts` models `ProfessionalService` with `id`, `name`, `category`, `description`, `applicableClients`, `fees`, `status`, `resources`, timestamps and optional image. The Supabase mapping uses `applicable_clients`, `created_at`, `updated_at` and nested `service_resources`.

**Critical mismatch:** `servicesDb.create/update/delete` calls `/api/services`, but `server/index.js` writes the separate `services` table. Thus admin writes may not affect the `professional_services` catalog read by the public site. Neither table has a schema definition in the five checked SQL files. Treat production schemas and records as unknown. Resolve this before selecting a canonical D1 source.

`data/serviceData.ts` has repeated template names, including `Proprietorship Registration` and `Partnership Firm Registration`; it contains an initial text-only block and later image-enriched entries. Name cannot safely serve as a unique migration key. Preserve source IDs; assign a unique stable slug only after reviewing collisions, categories and live URLs. `fallbackServices` is client-side content, not proof of persisted data.

## SQL-backed entities and fields

| Source file | Entity | Verified columns / behavior | D1 mapping considerations |
| --- | --- | --- | --- |
| `supabase_contact_schema.sql` | `contact_submissions` | UUID id; name, email, phone, service, message, created_at | Text IDs, timestamps as UTC strings; add status/consent only in new schema after product decision; escape and validate input |
| Same | `enrollments` | UUID id; contact, college_profession, program, price, payment_status/id, created_at | Store money in integer minor units after checking historical values |
| `supabase_clean_architecture.sql` | `consultants` | UUID id, name, specialty, base_fee, is_active, created_at | Boolean as integer; fees need money conversion |
| Same | `consultation_bookings` | UUID id, user/consultant IDs, contact, date/time, notes, amount, payment_id, status, timestamps; unique consultant/date/time | D1 foreign keys and transactional slot reservation; no cascaded deletion of existing records |
| `supabase_schema_audit.sql` | `consultation_bookings` | Older conflicting schema without consultant/status and unique date/time | Determine deployed schema from read-only introspection |
| `supabase_schema.sql` | `consultation_payments` | UUID id, user/contact, service_name, amount, Razorpay order/payment IDs, status, timestamps | Preserve payment IDs and immutable audit trail |
| `academy_setup.sql` | `academy_assets` | UUID id, title/type/category, description/image/amount/drive/author/status, tags array, metadata JSONB, counters, timestamps | Serialize arrays/JSON with validation; decide storage for files separately |
| Same | `academy_analytics` | UUID id, asset/user IDs, event type, duration, metadata, created_at | Foreign keys/indexes, retention limits |
| Same | `admin_notifications` | UUID id, type/title/message/read/asset_id/created_at | Boolean integer and retention |

Supabase row-level security policies appear in these SQL files. D1 does **not** execute those policies. Worker handlers must enforce equivalent authentication and roles before queries. Existing policies should not be assumed safe: contact/enrollment read policies check only `auth.role() = 'authenticated'`; payment update policy uses `true`.

## Code-referenced entities without full local schema

`profiles`, `orders`, `blogs`, `services`, `professional_services`, `service_resources`, `resources`, `security_logs`, `csv_import_logs` are referenced in code but no local `CREATE TABLE` was found. The code also references `academy_assets`, `academy_analytics`, `consultants`, `consultation_bookings`, `consultation_payments`, `contact_submissions` and `enrollments`. Read-only production introspection is required for types, constraints, counts, nullability and foreign keys. Do not infer that every local SQL file was applied.

## RPCs and side effects

- `get_public_booked_slots_v2` is defined in `supabase_clean_architecture.sql` and called by `services/localDb.ts`. Its implementation **deletes** stale pending bookings before listing slots; a D1 replacement must separate retention/expiry from reads and avoid deleting records during migration.
- `get_public_booked_slots` is an older definition in `supabase_schema_audit.sql`, not referenced by the current client.
- `increment_asset_views` and `increment_asset_downloads` are called in `server/index.js`; definitions were not found in local SQL. Verify live semantics and replace with atomic D1 updates.

## Proposed M02 D1 boundary

Implement local-only tables for `service_categories`, canonical `services`, `service_resources` and `enquiries`, plus migration ledger. Use TEXT IDs and stable slugs, UTC ISO timestamps, integer ordering and active flags, foreign keys and indexes. A public service API reads only active services; an enquiry API validates and stores contact input. Admin writes require authenticated role checks in the Worker. Do not import or overwrite production records until live schemas, row counts and duplicate conflicts are documented.

Suggested mapping: `professional_services` → canonical `services`; nested `service_resources` → D1 `service_resources`; `contact_submissions` → `enquiries` with a `legacy_id` and source marker for reconciliation. `services` (the API table) must be compared with `professional_services` before import. `productionServiceTemplates` and `fallbackServices` are candidate seed/reference data, not authoritative production records.

## Required read-only checks before import

1. Confirm active Netlify base directory and Supabase project. Export schema only, table counts and anonymized samples for both service tables, resources and contact submissions.
2. Compare service IDs, duplicate names, categories, status values, resource links and timestamps across sources. Preserve all rows, including inactive and duplicates, in export.
3. Capture schema version, RPC definitions, policies, indexes, auth user count and storage objects. Separate payment/user data migration from M02 service and enquiry work.
4. Define per-table CSV/JSON mappings, validation errors, count/checksum reconciliation and rollback exports before any write to D1.
