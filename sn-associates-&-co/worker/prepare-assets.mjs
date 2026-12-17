import { writeFileSync } from 'node:fs';

// Keep Netlify's redirect file in public/ for the existing deployment,
// but do not upload it as a Cloudflare static asset.
writeFileSync(new URL('../dist/.assetsignore', import.meta.url), '_redirects\n');
