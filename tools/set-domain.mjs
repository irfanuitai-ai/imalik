// Writes every tag that needs the site's real address: canonical, social URLs, structured data, robots and sitemap.
// Usage: node tools/set-domain.mjs https://your-domain.com   (safe to run again with another domain)
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
let site;
try { site = new URL(process.argv[2]); } catch { /* reported below */ }
if (!site || site.protocol !== 'https:') {
  console.error('Usage: node tools/set-domain.mjs https://your-domain.com');
  process.exit(1);
}
const url = site.origin + '/';
const page = new URL('index.html', root);
const card = `${url}images/social-card.png`;

const tags = `<!-- domain:start (written by tools/set-domain.mjs) -->
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${card}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Irfan Malik, IT Architect. Infrastructure, security, continuity.">
<!-- domain:end -->`;

let html = readFileSync(page, 'utf8').replace(/<!-- domain:start[\s\S]*?domain:end -->/, tags);
html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, open, json, close) => {
  const { url: _old, ...data } = JSON.parse(json);
  const { '@context': context, '@type': type, ...rest } = data;
  rest.mainEntity = { ...rest.mainEntity, '@id': `${url}#person`, url };
  return `${open}\n${JSON.stringify({ '@context': context, '@type': type, url, ...rest }, null, 2)}\n${close}`;
});
writeFileSync(page, html);
writeFileSync(new URL('robots.txt', root), `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`);
writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}</loc></url>
</urlset>
`);
console.log(`Domain set to ${url}`);
