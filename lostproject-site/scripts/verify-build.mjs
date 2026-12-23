import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const required = [
  'index.html',
  'tires/index.html',
  'tires/brands/index.html',
  'tires/brands/michelin/index.html',
  'tires/brands/bridgestone/index.html',
  'tires/brands/continental/index.html',
  'tires/brands/goodyear/index.html',
  'tires/brands/pirelli/index.html',
  'tires/brands/hankook/index.html',
  'tires/brands/kumho/index.html',
  'tires/brands/yokohama/index.html',
  'autocare/services/detail-wash/index.html',
  'autocare/services/interior-care/index.html',
  'autocare/services/paint-correction/index.html',
  'autocare/services/paint-protection/index.html',
  'autocare/services/wheel-and-tire-care/index.html',
  'maintenance/services/engine-oil/index.html',
  'maintenance/services/filters/index.html',
  'maintenance/services/general-inspection/index.html',,
  'autocare/index.html',
  'maintenance/index.html',
  'projects/index.html',
  'knowledge/index.html',
  'knowledge/tires/index.html',
  'knowledge/autocare/index.html',
  'knowledge/maintenance/index.html',
  'knowledge/projects/index.html',
  'about/index.html',
  'contact/index.html',
  '404.html',
  'assets/brand/lostproject-favicon.svg',
  'assets/images/hero/hero-workshop.webp',
  'assets/images/tires/tires-tread.webp',
  'assets/images/tires/tires-stack.webp',
  'assets/images/tires/tread-depth-gauge.webp',
  'assets/images/tires/worn-tire.webp',
  'assets/images/tires/tire-pressure-monitoring.webp',
  'assets/images/autocare/autocare-exterior-wash.webp',
  'assets/images/autocare/autocare-interior-seat.webp',
  'assets/images/autocare/autocare-paint-correction.webp',
  'assets/images/maintenance/maintenance-oil-change.webp',
  'assets/images/maintenance/maintenance-workshop.webp',
  'assets/images/projects/projects-night-drive.webp',
  'bai-viet/lop-dat-tien-co-phai-luon-tot-hon/index.html',
  'bai-viet/dung-chon-lop-chi-vi-thuong-hieu/index.html',
  'bai-viet/lop-mon-khi-nao-nen-thay/index.html',
  'bai-viet/ap-suat-lop-khong-lay-theo-hong-lop/index.html',
];

const missing = required.filter((file) => !fs.existsSync(path.join(root, file)));
if (missing.length) {
  console.error('Missing build output:', missing);
  process.exit(1);
}

const htmlFiles = [];
const walk = (directory) => {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, item.name);
    if (item.isDirectory()) walk(full);
    else if (item.isFile() && item.name.endsWith('.html')) htmlFiles.push(full);
  }
};
walk(root);

const imageErrors = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const tags = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
  for (const tag of tags) {
    const src = tag.match(/\bsrc="([^"]*)"/i)?.[1] ?? '';
    const alt = tag.match(/\balt="([^"]*)"/i)?.[1]?.trim() ?? '';
    if (!src) imageErrors.push(`${path.relative(root, file)}: img missing src`);
    if (!alt) imageErrors.push(`${path.relative(root, file)}: img missing descriptive alt`);
    if (/images\.unsplash\.com/i.test(src)) imageErrors.push(`${path.relative(root, file)}: remote Unsplash hotlink remains`);
    if (src && !/^(https?:|data:|\/\/)/i.test(src)) {
      const pathname = new URL(src, 'https://local.invalid').pathname;
      const relative = pathname.replace(/^\/tire-hub\//, '').replace(/^\//, '');
      if (!fs.existsSync(path.join(root, relative))) {
        imageErrors.push(`${path.relative(root, file)}: local image not found: ${src}`);
      }
    }
  }
}
if (imageErrors.length) {
  console.error('Image checks failed:', imageErrors);
  process.exit(1);
}

const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cssDir = path.join(root, '_astro');
const cssFiles = fs.existsSync(cssDir) ? fs.readdirSync(cssDir).filter((name) => name.endsWith('.css')) : [];
const css = cssFiles.map((name) => fs.readFileSync(path.join(cssDir, name), 'utf8')).join('\n');
const articleDirectory = path.join(root, 'bai-viet');
const generatedArticles = fs.readdirSync(articleDirectory, { withFileTypes: true }).filter((entry) => entry.isDirectory()).length;

const checks = [
  ['brand name', /LostProject/i.test(home)],
  ['hero headline', /Làm tới nơi tới chốn/i.test(home)],
  ['reduced motion support', /prefers-reduced-motion/.test(css)],
  ['four main domains', /TIRES[\s\S]*AUTOCARE[\s\S]*MAINTENANCE[\s\S]*PROJECTS/i.test(home)],
  ['four generated articles', generatedArticles === 4],
  ['all article routes generated', required.filter((file) => file.startsWith('bai-viet/')).every((file) => fs.existsSync(path.join(root, file)))],
];
const failed = checks.filter(([, passed]) => !passed);
if (failed.length) {
  console.error('Build content checks failed:', failed.map(([name]) => name));
  process.exit(1);
}

console.log(`Build verification passed: ${required.length} required files, ${htmlFiles.length} HTML pages, ${checks.length} content checks and all local image/alt checks.`);
