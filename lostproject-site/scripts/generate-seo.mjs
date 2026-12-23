import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const siteOrigin = 'https://madmandd.github.io';
const basePath = '/tire-hub';

if (!fs.existsSync(dist)) throw new Error('Build directory not found. Run astro build first.');

const htmlFiles = [];
const walk = (directory) => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) htmlFiles.push(fullPath);
  }
};
walk(dist);

const toRoute = (filePath) => {
  let relative = path.relative(dist, filePath).split(path.sep).join('/');
  if (relative === 'index.html') return '/';
  if (relative === '404.html') return null;
  if (relative.endsWith('/index.html')) relative = relative.slice(0, -'index.html'.length);
  else relative = relative.replace(/\.html$/, '/');
  return relative.startsWith('/') ? relative : `/${relative}`;
};

const urls = [];
for (const filePath of htmlFiles) {
  const route = toRoute(filePath);
  if (!route) continue;
  const publicUrl = `${siteOrigin}${basePath}${route === '/' ? '/' : route}`;
  let html = fs.readFileSync(filePath, 'utf8');
  if (!/<link\s+rel=["']canonical["']/i.test(html)) {
    html = html.replace('</head>', `  <link rel="canonical" href="${publicUrl}" />\n</head>`);
  }
  if (!/<meta\s+property=["']og:url["']/i.test(html)) {
    html = html.replace('</head>', `  <meta property="og:url" content="${publicUrl}" />\n</head>`);
  }
  fs.writeFileSync(filePath, html, 'utf8');
  urls.push(publicUrl);
}
urls.sort();

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((url) => `  <url><loc>${url}</loc></url>`),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), xml, 'utf8');
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}${basePath}/sitemap.xml\n`, 'utf8');

console.log(`SEO files generated: ${urls.length} canonical URLs in sitemap.xml and robots.txt.`);
