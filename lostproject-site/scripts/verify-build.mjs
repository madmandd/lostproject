import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const required = [
  'index.html','tires/index.html','tires/brands/index.html',
  'tires/brands/michelin/index.html','tires/brands/bridgestone/index.html','tires/brands/continental/index.html','tires/brands/goodyear/index.html','tires/brands/pirelli/index.html','tires/brands/hankook/index.html','tires/brands/kumho/index.html','tires/brands/yokohama/index.html',
  'autocare/services/detail-wash/index.html','autocare/services/interior-care/index.html','autocare/services/paint-correction/index.html','autocare/services/paint-protection/index.html','autocare/services/wheel-and-tire-care/index.html',
  'maintenance/services/engine-oil/index.html','maintenance/services/filters/index.html','maintenance/services/general-inspection/index.html',
  'autocare/index.html','maintenance/index.html','projects/index.html','knowledge/index.html','knowledge/tires/index.html','knowledge/autocare/index.html','knowledge/maintenance/index.html','knowledge/projects/index.html','about/index.html','contact/index.html','search/index.html','privacy/index.html','terms/index.html','404.html',
  'sitemap.xml','robots.txt','search-index.json','assets/brand/lostproject-favicon.svg',
  'assets/images/hero/hero-workshop.webp','assets/images/tires/tires-tread.webp','assets/images/tires/tires-stack.webp','assets/images/tires/tread-depth-gauge.webp','assets/images/tires/worn-tire.webp','assets/images/tires/tire-pressure-monitoring.webp',
  'assets/images/autocare/autocare-exterior-wash.webp','assets/images/autocare/autocare-interior-seat.webp','assets/images/autocare/autocare-paint-correction.webp','assets/images/maintenance/maintenance-oil-change.webp','assets/images/maintenance/maintenance-workshop.webp','assets/images/projects/projects-night-drive.webp',
  'bai-viet/lop-dat-tien-co-phai-luon-tot-hon/index.html','bai-viet/dung-chon-lop-chi-vi-thuong-hieu/index.html','bai-viet/lop-mon-khi-nao-nen-thay/index.html','bai-viet/ap-suat-lop-khong-lay-theo-hong-lop/index.html'
];
const missing = required.filter((file) => !fs.existsSync(path.join(root,file)));
if (missing.length) { console.error('Missing build output:',missing); process.exit(1); }

const htmlFiles=[];
const walk=(dir)=>{for(const item of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,item.name);if(item.isDirectory())walk(full);else if(item.isFile()&&item.name.endsWith('.html'))htmlFiles.push(full);}};
walk(root);
const imageErrors=[];
for(const file of htmlFiles){
  const html=fs.readFileSync(file,'utf8');
  for(const tag of [...html.matchAll(/<img\b[^>]*>/gi)].map(x=>x[0])){
    const src=tag.match(/\bsrc="([^"]*)"/i)?.[1]??'';
    const alt=tag.match(/\balt="([^"]*)"/i)?.[1]?.trim()??'';
    if(!src)imageErrors.push(`${path.relative(root,file)}: img missing src`);
    if(!alt)imageErrors.push(`${path.relative(root,file)}: img missing alt`);
    if(/images\.unsplash\.com/i.test(src))imageErrors.push(`${path.relative(root,file)}: remote Unsplash hotlink remains`);
    if(src&&!/^(https?:|data:|\/\/)/i.test(src)){
      const pathname=new URL(src,'https://local.invalid').pathname;
      const relative=pathname.replace(/^\/tire-hub\/lostproject\//,'').replace(/^\//,'');
      if(!fs.existsSync(path.join(root,relative)))imageErrors.push(`${path.relative(root,file)}: local image missing ${src}`);
    }
  }
}
if(imageErrors.length){console.error('Image checks failed:',imageErrors);process.exit(1);}

const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
const cssDir=path.join(root,'_astro');
const cssFiles=fs.existsSync(cssDir)?fs.readdirSync(cssDir).filter(n=>n.endsWith('.css')):[];
const css=cssFiles.map(n=>fs.readFileSync(path.join(cssDir,n),'utf8')).join('\n');
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const robots=fs.readFileSync(path.join(root,'robots.txt'),'utf8');
const sitemapCount=(sitemap.match(/<loc>/g)??[]).length;
const canonicalMissing=htmlFiles.filter(file=>file.endsWith('404.html')?false:!(/rel="canonical"/.test(fs.readFileSync(file,'utf8'))));
const articleDirs=fs.readdirSync(path.join(root,'bai-viet'),{withFileTypes:true}).filter(x=>x.isDirectory()).length;
const checks=[
 ['brand name',/LostProject/i.test(home)],
 ['hero headline',/Làm tới nơi tới chốn/i.test(home)],
 ['reduced motion support',/prefers-reduced-motion/.test(css)],
 ['four main domains',/TIRES[\s\S]*AUTOCARE[\s\S]*MAINTENANCE[\s\S]*PROJECTS/i.test(home)],
 ['four generated articles',articleDirs===4],
 ['robots points to sitemap',robots.includes('/tire-hub/lostproject/sitemap.xml')],
 ['sitemap generated routes',sitemapCount===htmlFiles.length-1],
 ['404 excluded from sitemap',!sitemap.includes('/404.html')],
 ['all indexable pages have canonical',canonicalMissing.length===0],
];
const failed=checks.filter(([,passed])=>!passed);
if(failed.length){console.error('Build checks failed:',failed.map(([name])=>name));if(canonicalMissing.length)console.error('Pages missing canonical:',canonicalMissing.map(f=>path.relative(root,f)));console.error('Sitemap URLs:',sitemapCount);process.exit(1);}
console.log(`Build verification passed: ${required.length} required files, ${htmlFiles.length} HTML pages, ${sitemapCount} sitemap URLs and ${checks.length} checks.`);
