import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const required = [
  'index.html',
  'tires/index.html',
  'tires/brands/index.html',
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

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cssDir = path.join(root, '_astro');
const cssFiles = fs.existsSync(cssDir) ? fs.readdirSync(cssDir).filter((name) => name.endsWith('.css')) : [];
const css = cssFiles.map((name) => fs.readFileSync(path.join(cssDir, name), 'utf8')).join('\n');

const checks = [
  ['brand name', /LostProject/i.test(html)],
  ['hero headline', /Làm tới nơi tới chốn/i.test(html)],
  ['reduced motion support', /prefers-reduced-motion/.test(css)],
  ['four main domains', /TIRES[\s\S]*AUTOCARE[\s\S]*MAINTENANCE[\s\S]*PROJECTS/i.test(html)],
  ['local image paths', !/images\.unsplash\.com/.test(html)],
  ['article content collection', fs.readdirSync(path.join(root, 'bai-viet')).length >= 4],
];

const failed = checks.filter(([, passed]) => !passed);
if (failed.length) {
  console.error('Build content checks failed:', failed.map(([name]) => name));
  process.exit(1);
}

console.log(`Build verification passed: ${required.length} required files and ${checks.length} content checks.`);
