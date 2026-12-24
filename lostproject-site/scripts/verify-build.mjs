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
  'bai-viet/lop-dat-tien-co-phai-luon-tot-hon/index.html','bai-viet/dung-chon-lop-chi-vi-thuong-hieu/index.html','bai-viet/lop-mon-khi-nao-nen-thay/index.html','bai-viet/ap-suat-lop-khong-lay-theo-hong-lop/index.html',
  'bai-viet/doc-thong-so-lop-205-55-r16/index.html','bai-viet/hydroplaning-vi-sao-xe-truot-nuoc/index.html','bai-viet/dao-lop-dinh-ky-khi-nao-va-the-nao/index.html','bai-viet/thay-hai-lop-moi-lap-o-truc-sau/index.html',
  'bai-viet/michelin-primacy-5-vs-bridgestone-turanza-6/index.html','bai-viet/michelin-primacy-5-vs-continental-ultracontact-uc7/index.html','bai-viet/continental-uc7-vs-hankook-ventus-prime4/index.html',
  'bai-viet/michelin-primacy-5-vs-pilot-sport-5/index.html','bai-viet/bridgestone-turanza-6-vs-potenza-sport/index.html','bai-viet/continental-sportcontact-7-vs-michelin-pilot-sport-5/index.html',
  'bai-viet/chon-dau-dong-co-khong-chi-nhin-5w30/index.html','bai-viet/dau-phanh-hut-am-va-thoi-diem-thay/index.html','bai-viet/nuoc-lam-mat-khong-chon-theo-mau/index.html'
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
      const relative=pathname.replace(/^\/lostproject\//,'').replace(/^\//,'');
      if(!fs.existsSync(path.join(root,relative)))imageErrors.push(`${path.relative(root,file)}: local image missing ${src}`);
    }
  }
}

if(imageErrors.length){console.error('Image checks failed:',imageErrors);process.exit(1);}

const baseOrigin = 'https://madmandd.github.io';
const basePath = '/lostproject';
const linkErrors = [];
const localPathFor = (pathname) => {
  if (!pathname.startsWith(basePath + '/')) return null;
  const relative = decodeURIComponent(pathname.slice(basePath.length + 1));
  let target = path.join(root, relative);
  if (!relative || pathname.endsWith('/')) target = path.join(target, 'index.html');
  return target;
};
for (const file of htmlFiles) {
  const relativeFile = path.relative(root, file).split(path.sep).join('/');
  let route = relativeFile === 'index.html'
    ? '/'
    : relativeFile.endsWith('/index.html')
      ? '/' + relativeFile.slice(0, -'index.html'.length)
      : '/' + relativeFile;
  const pageUrl = new URL(basePath + (route === '/' ? '/' : route), baseOrigin);
  const html = fs.readFileSync(file, 'utf8');
  const anchorTags = [...html.matchAll(/<a\b[^>]*>/gi)].map((match) => match[0]);
  for (const tag of anchorTags) {
    const href = tag.match(/\bhref="([^"]*)"/i)?.[1];
    if (!href || /^(#|mailto:|tel:|javascript:|data:)/i.test(href)) continue;
    let destination;
    try { destination = new URL(href.replace(/&amp;/g, '&'), pageUrl); }
    catch { linkErrors.push(`${relativeFile}: invalid href ${href}`); continue; }
    if (destination.origin !== baseOrigin) continue;
    if (destination.pathname.startsWith('/tire-hub/') && !destination.pathname.startsWith(basePath + '/')) {
      linkErrors.push(`${relativeFile}: link escapes LOSTPROJECT base path: ${href}`);
      continue;
    }
    if (!destination.pathname.startsWith(basePath + '/')) continue;
    const target = localPathFor(destination.pathname);
    if (target && !fs.existsSync(target)) {
      linkErrors.push(`${relativeFile}: linked page missing: ${href}`);
    }
  }
  const searchIndexUrl = html.match(/data-search-index="([^"]+)"/)?.[1];
  if (searchIndexUrl) {
    const destination = new URL(searchIndexUrl, pageUrl);
    const target = localPathFor(destination.pathname);
    if (!target || !fs.existsSync(target)) linkErrors.push(`${relativeFile}: search index path invalid: ${searchIndexUrl}`);
  }
}
const searchIndex = JSON.parse(fs.readFileSync(path.join(root, 'search-index.json'), 'utf8'));
for (const item of searchIndex) {
  const destination = new URL(item.url);
  const target = localPathFor(destination.pathname);
  if (!target || !fs.existsSync(target)) linkErrors.push(`search-index.json: result target missing: ${item.url}`);
}
const taxonomySource = fs.readFileSync(path.resolve('src/data/knowledge-taxonomy.ts'), 'utf8');
const validTopicGroups = new Set([...taxonomySource.matchAll(/id:\s*'([^']+)'/g)].map((match) => match[1]));
const publishedArticles = fs.readdirSync(path.resolve('src/content/articles'), { withFileTypes: true }).filter((file) => file.isFile() && file.name.endsWith('.md')).map((file) => {
  const raw = fs.readFileSync(path.resolve('src/content/articles', file.name), 'utf8');
  if (!/^status: *published *$/m.test(raw)) return null;
  const category = raw.match(/^category: *([a-z]+) *$/m)?.[1] ?? '';
  const topicGroup = raw.match(/^topicGroup: *([a-z0-9-]+) *$/m)?.[1] ?? '';
  const slug = raw.match(/^slug: *"([^"]+)" *$/m)?.[1] ?? '';
  const tagLine = raw.match(/^tags: *\[([^\]]*)\] *$/m)?.[1] ?? '';
  const tags = [...tagLine.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
  return { file: file.name, category, topicGroup, slug, tags };
}).filter(Boolean);
const articleSearchDocs = searchIndex.filter((item) => new URL(item.url).pathname.includes('/bai-viet/'));
const taxonomyErrors = [];
for (const article of publishedArticles) {
  if (!['tires', 'maintenance', 'autocare', 'projects'].includes(article.category)) taxonomyErrors.push(`${article.file}: invalid category ${article.category}`);
  if (!validTopicGroups.has(article.topicGroup)) taxonomyErrors.push(`${article.file}: unknown topicGroup ${article.topicGroup}`);
  if (!article.slug || !article.tags.length) taxonomyErrors.push(`${article.file}: missing slug or tags`);
  const indexed = articleSearchDocs.find((item) => new URL(item.url).pathname.endsWith(`/bai-viet/${article.slug}/`));
  if (!indexed || indexed.category !== article.category || indexed.topicGroup !== article.topicGroup) taxonomyErrors.push(`${article.file}: category/topic metadata missing from search index`);
  if (indexed && article.tags.some((tag) => !(indexed.tags || []).includes(tag))) taxonomyErrors.push(`${article.file}: one or more tags missing from search index`);
}
if (taxonomyErrors.length) {
  console.error('Knowledge taxonomy/search checks failed:', taxonomyErrors);
  process.exit(1);
}
if (linkErrors.length) {
  console.error('Internal link checks failed:', linkErrors);
  process.exit(1);
}

const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
const cssDir=path.join(root,'_astro');
const cssFiles=fs.existsSync(cssDir)?fs.readdirSync(cssDir).filter(n=>n.endsWith('.css')):[];
const css=cssFiles.map(n=>fs.readFileSync(path.join(cssDir,n),'utf8')).join('\n');
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const robots=fs.readFileSync(path.join(root,'robots.txt'),'utf8');
const sitemapCount=(sitemap.match(/<loc>/g)??[]).length;
const canonicalMissing=htmlFiles.filter(file=>file.endsWith('404.html')?false:!(/rel="canonical"/.test(fs.readFileSync(file,'utf8'))));
const articleDirs=fs.readdirSync(path.join(root,'bai-viet'),{withFileTypes:true}).filter(x=>x.isDirectory()).length;
const sourceArticleFiles=fs.readdirSync(path.resolve('src/content/articles'),{withFileTypes:true}).filter(x=>x.isFile()&&x.name.endsWith('.md'));
const publishedSourceCount=sourceArticleFiles.filter(file=>/^status: *published *$/m.test(fs.readFileSync(path.resolve('src/content/articles',file.name),'utf8'))).length;
const checks=[
 ['brand name',/LostProject/i.test(home)],
 ['hero headline',/Làm tới nơi tới chốn/i.test(home)],
 ['reduced motion support',/prefers-reduced-motion/.test(css)],
 ['four main domains',/TIRES[\s\S]*AUTOCARE[\s\S]*MAINTENANCE[\s\S]*PROJECTS/i.test(home)],
 ['published articles match generated routes',articleDirs===publishedSourceCount],
 ['search index contains metadata for every published article',articleSearchDocs.length===publishedSourceCount],
 ['every published article has valid category, topic group and tags',taxonomyErrors.length===0],
 ['robots points to sitemap',robots.includes('/lostproject/sitemap.xml')],
 ['sitemap generated routes',sitemapCount===htmlFiles.length-1],
 ['404 excluded from sitemap',!sitemap.includes('/404.html')],
 ['all indexable pages have canonical',canonicalMissing.length===0],
 ['internal links resolve inside deployment path',linkErrors.length===0],
];
const failed=checks.filter(([,passed])=>!passed);
if(failed.length){console.error('Build checks failed:',failed.map(([name])=>name));if(canonicalMissing.length)console.error('Pages missing canonical:',canonicalMissing.map(f=>path.relative(root,f)));console.error('Sitemap URLs:',sitemapCount);process.exit(1);}
console.log(`Build verification passed: ${required.length} required files, ${htmlFiles.length} HTML pages, ${sitemapCount} sitemap URLs and ${checks.length} checks and zero broken internal links.`);
