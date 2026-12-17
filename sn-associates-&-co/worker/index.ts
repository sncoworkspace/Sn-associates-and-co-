/// <reference types="@cloudflare/workers-types" />

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
}

interface ServiceRow {
  id: string;
  slug: string;
  category_id: string;
  category_slug: string;
  category_name: string;
  name: string;
  description: string;
  applicable_clients: string;
  fees: string;
  image: string | null;
  status: string;
}

const json = (body: unknown, status = 200, extraHeaders: HeadersInit = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extraHeaders },
  });

const error = (message: string, status: number) => json({ error: message }, status);
const textField = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max + 1) : '';

async function createEnquiry(request: Request, env: Env): Promise<Response> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return error('Expected application/json', 415);
  }
  if (Number(request.headers.get('content-length') || 0) > 8192) return error('Request too large', 413);

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 8192) return error('Request too large', 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return error('Invalid request body', 400);
    body = parsed as Record<string, unknown>;
  } catch {
    return error('Invalid JSON', 400);
  }

  // A hidden form field allows a simple bot trap without disclosing storage details.
  if (textField(body.website, 100)) return json({ success: true }, 201);

  const name = textField(body.name, 120);
  const email = textField(body.email, 254).toLowerCase();
  const phone = textField(body.phone, 40);
  const company = textField(body.company, 160);
  const message = textField(body.message, 4000);
  const service = textField(body.service, 200);
  if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 || phone.length > 40 || company.length > 160 ||
      message.length < 10 || message.length > 4000 || service.length > 200) {
    return error('Please provide a valid name, email, and message', 400);
  }

  const matched = service
    ? await env.DB.prepare('SELECT id FROM services WHERE id = ? OR slug = ? OR name = ? LIMIT 1')
        .bind(service, service, service).first<{ id: string }>()
    : null;
  const id = crypto.randomUUID();
  await env.DB.prepare(`INSERT INTO enquiries
    (id, name, email, phone, service_id, service_label, company, message, source)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'contact')`)
    .bind(id, name, email, phone || null, matched?.id || null, service || null, company || null, message)
    .run();
  return json({ success: true, enquiryId: id }, 201);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/api/service-categories' && request.method === 'GET') {
        const { results } = await env.DB.prepare(
          'SELECT id, slug, name, display_order AS displayOrder FROM service_categories ORDER BY display_order, name'
        ).all();
        return json({ categories: results }, 200, { 'cache-control': 'public, max-age=300' });
      }
      if (url.pathname === '/api/services' && request.method === 'GET') {
        const { results } = await env.DB.prepare(`SELECT s.id, s.slug, s.category_id, c.slug AS category_slug,
          c.name AS category_name, s.name, s.description, s.applicable_clients, s.fees, s.image, s.status
          FROM services s JOIN service_categories c ON c.id = s.category_id
          WHERE s.status = 'Active' ORDER BY c.display_order, s.display_order, s.name`).all<ServiceRow>();
        return json({ services: results.map((row) => ({
          id: row.id, slug: row.slug, categoryId: row.category_id,
          categorySlug: row.category_slug, categoryName: row.category_name,
          name: row.name, description: row.description,
          applicableClients: JSON.parse(row.applicable_clients), fees: row.fees,
          image: row.image, status: row.status,
        })) }, 200, { 'cache-control': 'public, max-age=300' });
      }
      if (url.pathname === '/api/leads' && request.method === 'POST') return createEnquiry(request, env);
      if (url.pathname.startsWith('/api/')) return error('Not found', 404);
      return env.ASSETS.fetch(request);
    } catch (cause) {
      console.error('Worker request failed', cause instanceof Error ? cause.message : 'unknown error');
      return error('Internal server error', 500);
    }
  },
};
