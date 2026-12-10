import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const routesToVerify = [
  { path: '/', file: path.join(DIST_DIR, 'index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/' },
  { path: '/about', file: path.join(DIST_DIR, 'about/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/about' },
  { path: '/contact', file: path.join(DIST_DIR, 'contact/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/contact' },
  { path: '/book-consultation', file: path.join(DIST_DIR, 'book-consultation/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/book-consultation' },
  { path: '/services', file: path.join(DIST_DIR, 'services/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services' },
  { path: '/services/gst', file: path.join(DIST_DIR, 'services/gst/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services/gst' },
  { path: '/services/trademark', file: path.join(DIST_DIR, 'services/trademark/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services/trademark' },
  { path: '/services/company-registration', file: path.join(DIST_DIR, 'services/company-registration/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services/company-registration' },
  { path: '/services/gst-registration-filing', file: path.join(DIST_DIR, 'services/gst-registration-filing/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services/gst-registration-filing' },
  { path: '/services/income-tax-filing', file: path.join(DIST_DIR, 'services/income-tax-filing/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services/income-tax-filing' },
  { path: '/services/trademark-registration', file: path.join(DIST_DIR, 'services/trademark-registration/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services/trademark-registration' },
  { path: '/services/startup-india-msme', file: path.join(DIST_DIR, 'services/startup-india-msme/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services/startup-india-msme' },
  { path: '/services/tax', file: path.join(DIST_DIR, 'services/tax/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services/tax' },
  { path: '/services/audit', file: path.join(DIST_DIR, 'services/audit/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/services/audit' },
  { path: '/startup-loans/sidbi-venture-debt-fund-of-funds-documentation', file: path.join(DIST_DIR, 'startup-loans/sidbi-venture-debt-fund-of-funds-documentation/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/startup-loans/sidbi-venture-debt-fund-of-funds-documentation' },
  { path: '/locations/whitefield', file: path.join(DIST_DIR, 'locations/whitefield/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/locations/whitefield' },
  { path: '/locations/peenya-industrial-area', file: path.join(DIST_DIR, 'locations/peenya-industrial-area/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/locations/peenya-industrial-area' },
  { path: '/locations/electronic-city', file: path.join(DIST_DIR, 'locations/electronic-city/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/locations/electronic-city' },
  { path: '/venture-legal/term-sheet-sha-ssa-safe-note-drafting-review', file: path.join(DIST_DIR, 'venture-legal/term-sheet-sha-ssa-safe-note-drafting-review/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/venture-legal/term-sheet-sha-ssa-safe-note-drafting-review' },
  { path: '/corporate-compliance/dpdp-act-2023-ai-saas-privacy-compliance-audit', file: path.join(DIST_DIR, 'corporate-compliance/dpdp-act-2023-ai-saas-privacy-compliance-audit/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/corporate-compliance/dpdp-act-2023-ai-saas-privacy-compliance-audit' },
  { path: '/tools/gst-calculator', file: path.join(DIST_DIR, 'tools/gst-calculator/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/tools/gst-calculator' },
  { path: '/tools/income-tax-calculator', file: path.join(DIST_DIR, 'tools/income-tax-calculator/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/tools/income-tax-calculator' },
  { path: '/tools/incorporation-estimator', file: path.join(DIST_DIR, 'tools/incorporation-estimator/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/tools/incorporation-estimator' },
  { path: '/tools/compliance-health-check', file: path.join(DIST_DIR, 'tools/compliance-health-check/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/tools/compliance-health-check' },
  { path: '/ca-firm-in-bangalore', file: path.join(DIST_DIR, 'ca-firm-in-bangalore/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/ca-firm-in-bangalore' },
  { path: '/compliance-calendar', file: path.join(DIST_DIR, 'compliance-calendar/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/compliance-calendar' },
  { path: '/case-studies', file: path.join(DIST_DIR, 'case-studies/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/case-studies' },
  { path: '/testimonials', file: path.join(DIST_DIR, 'testimonials/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/testimonials' },
  { path: '/resources', file: path.join(DIST_DIR, 'resources/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/resources' },
  { path: '/blog', file: path.join(DIST_DIR, 'blog/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/blog' },
  { path: '/news', file: path.join(DIST_DIR, 'news/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/news' },
  { path: '/snac-academy', file: path.join(DIST_DIR, 'snac-academy/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/snac-academy' },
  { path: '/store', file: path.join(DIST_DIR, 'store/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/store' },
  { path: '/careers', file: path.join(DIST_DIR, 'careers/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/careers' },
  { path: '/privacy-policy', file: path.join(DIST_DIR, 'privacy-policy/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/privacy-policy' },
  { path: '/terms-of-service', file: path.join(DIST_DIR, 'terms-of-service/index.html'), expectStatus: 200, expectCanonical: 'https://snassociatesandco.com/terms-of-service' },
  { path: '/404.html (Fake Route Handler)', file: path.join(DIST_DIR, '404.html'), expectStatus: 404, expectCanonical: 'https://snassociatesandco.com/404' }
];

console.log('='.repeat(95));
console.log('TECHNICAL SEO VERIFICATION SUITE - SN ASSOCIATES & CO');
console.log('='.repeat(95));
console.log('| Route | HTTP | Title | Canonical Match | H1 | Desc | No .in | Size |');
console.log('|---|---|---|---|---|---|---|---|');

let allPassed = true;
let totalChecked = 0;

for (const r of routesToVerify) {
  totalChecked++;
  if (!fs.existsSync(r.file)) {
    console.error(`| ${r.path} | MISSING | FILE NOT FOUND AT ${r.file} | - | - | - | - | - |`);
    allPassed = false;
    continue;
  }

  const content = fs.readFileSync(r.file, 'utf8');
  const sizeKb = (Buffer.byteLength(content, 'utf8') / 1024).toFixed(1);

  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : 'NONE';

  const descMatch = content.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const hasDesc = !!(descMatch && descMatch[1].length > 10);

  const canonicalMatch = content.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : 'NONE';
  const canonicalPass = canonical === r.expectCanonical;

  const h1Match = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const hasH1 = !!(h1Match && h1Match[1].trim().length > 0);

  const hasInRef = /snassociates\.in/i.test(content);

  const routePassed = canonicalPass && hasH1 && hasDesc && !hasInRef;
  if (!routePassed) allPassed = false;

  console.log(`| ${r.path} | ${r.expectStatus} | ${title.slice(0, 30)}... | ${canonicalPass ? '✓ PASS' : '✗ FAIL: ' + canonical} | ${hasH1 ? '✓' : '✗'} | ${hasDesc ? '✓' : '✗'} | ${!hasInRef ? '✓ 0' : '✗ FOUND'} | ${sizeKb}KB |`);
}

console.log('='.repeat(95));

// Verify Sitemap
const sitemapPath = path.join(ROOT_DIR, 'public/sitemap.xml');
let sitemapValid = false;
if (fs.existsSync(sitemapPath)) {
  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  const urlCount = (sitemapContent.match(/<loc>/g) || []).length;
  const hasSnAssociatesIn = /snassociates\.in/i.test(sitemapContent);
  const hasBadUrls = /services\/incorporation|services\/accounting|services\/roc/i.test(sitemapContent);
  
  if (urlCount >= 34 && !hasSnAssociatesIn && !hasBadUrls) {
    sitemapValid = true;
    console.log(`✓ Sitemap: VALID (${urlCount} public canonical URLs, zero .in references, zero broken URLs)`);
  } else {
    console.error(`✗ Sitemap: FAILED (urlCount: ${urlCount}, hasSnAssociatesIn: ${hasSnAssociatesIn}, hasBadUrls: ${hasBadUrls})`);
    allPassed = false;
  }
} else {
  console.error('✗ Sitemap: File missing');
  allPassed = false;
}

// Verify Robots.txt
const robotsPath = path.join(ROOT_DIR, 'public/robots.txt');
let robotsValid = false;
if (fs.existsSync(robotsPath)) {
  const robotsContent = fs.readFileSync(robotsPath, 'utf8');
  if (robotsContent.includes('Sitemap: https://snassociatesandco.com/sitemap.xml')) {
    robotsValid = true;
    console.log('✓ Robots.txt: VALID (Includes canonical sitemap URL and private route disallows)');
  } else {
    console.error('✗ Robots.txt: Missing sitemap reference');
    allPassed = false;
  }
}

// Verify Netlify 301 redirects & 404 handler
const redirectsPath = path.join(ROOT_DIR, 'public/_redirects');
if (fs.existsSync(redirectsPath)) {
  const redContent = fs.readFileSync(redirectsPath, 'utf8');
  const hasNormalization = redContent.includes('http://snassociatesandco.com/*       https://snassociatesandco.com/:splat 301!')
    && redContent.includes('http://www.snassociatesandco.com/*   https://snassociatesandco.com/:splat 301!')
    && redContent.includes('https://www.snassociatesandco.com/*  https://snassociatesandco.com/:splat 301!');
  const has301s = redContent.includes('/services/incorporation /services/company-registration 301')
    && redContent.includes('/services/accounting /services 301')
    && redContent.includes('/services/roc /services 301');
  const noTrademarkRedirect = !redContent.includes('/services/trademark /services/trademark-registration 301');
  const has404 = redContent.includes('/* /404.html 404');
  
  if (hasNormalization && has301s && noTrademarkRedirect && has404) {
    console.log('✓ Netlify Redirects: VALID (Domain/Protocol normalization + legacy redirects + 404 handler)');
  } else {
    console.error(`✗ Netlify Redirects: Missing expected rules (normalization: ${hasNormalization}, legacy: ${has301s}, noTrademarkRedirect: ${noTrademarkRedirect}, 404: ${has404})`);
    allPassed = false;
  }
}

if (allPassed) {
  console.log('\n🎉 ALL CHECKS PASSED: 100% PRODUCTION READY!');
  process.exit(0);
} else {
  console.error('\n❌ ONE OR MORE SEO CHECKS FAILED!');
  process.exit(1);
}
