import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const required = ['index.html','tires/index.html','tires/brands/index.html','autocare/index.html','maintenance/index.html','projects/index.html','knowledge/index.html','about/index.html','contact/index.html','404.html','assets/brand/lostproject-favicon.svg'];
const missing = required.filter((file) => !fs.existsSync(path.join(root,file)));
if (missing.length) { console.error('Missing build output:', missing); process.exit(1); }
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
const checks = [['brand',/LostProject/i],['headline',/Làm tới nơi tới chốn/i],['motion preference',/prefers-reduced-motion/i],['four domains',/TIRES[\s\S]*AUTOCARE[\s\S]*MAINTENANCE[\s\S]*PROJECTS/i]];
const failed = checks.filter(([,pattern]) => !pattern.test(html));
if (failed.length) { console.error('Build content checks failed:',failed.map(([name])=>name)); process.exit(1); }
console.log(`Build verification passed: ${required.length} required files and ${checks.length} content checks.`);
