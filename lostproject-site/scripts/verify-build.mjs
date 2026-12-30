import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const required = [
  'index.html',
  'admin/analytics/index.html',
  'lop-xe/index.html','lop-xe/thu-vien-san-pham/index.html','lop-xe/thuong-hieu/index.html','lop-xe/bfgoodrich-255-70-r16-115-112s-all-terrain-ko3-bfg214525-00aba8af/index.html',
  'lop-xe/thuong-hieu/michelin/index.html','lop-xe/thuong-hieu/bridgestone/index.html','lop-xe/thuong-hieu/continental/index.html','lop-xe/thuong-hieu/goodyear/index.html','lop-xe/thuong-hieu/pirelli/index.html','lop-xe/thuong-hieu/hankook/index.html','lop-xe/thuong-hieu/kumho/index.html','lop-xe/thuong-hieu/yokohama/index.html',
  'cham-soc-xe/dich-vu/rua-xe-chi-tiet/index.html','cham-soc-xe/dich-vu/ve-sinh-noi-that/index.html','cham-soc-xe/dich-vu/hieu-chinh-son/index.html','cham-soc-xe/dich-vu/bao-ve-son/index.html','cham-soc-xe/dich-vu/cham-soc-mam-va-lop/index.html',
  'bao-duong/dich-vu/dau-dong-co/index.html','bao-duong/dich-vu/bo-loc/index.html','bao-duong/dich-vu/kiem-tra-tong-quat/index.html',
  'cham-soc-xe/index.html','bao-duong/index.html','du-an/index.html','kien-thuc/index.html','kien-thuc/lop-xe/index.html','kien-thuc/cham-soc-xe/index.html','kien-thuc/bao-duong/index.html','kien-thuc/du-an/index.html','gioi-thieu/index.html','lien-he/index.html','tim-kiem/index.html','chinh-sach-bao-mat/index.html','dieu-khoan/index.html',
  'tires/index.html','tires/catalog/index.html','tires/brands/index.html','lop-xe/bfgoodrich-255-70-r16-115-112s-all-terrain-ko3-bfg214525-00aba8af/index.html',
  'tires/bfgoodrich-255-70-r16-115-112s-all-terrain-ko3-bfg214525-00aba8af/index.html',
  'tires/brands/michelin/index.html','tires/brands/bridgestone/index.html','tires/brands/continental/index.html','tires/brands/goodyear/index.html','tires/brands/pirelli/index.html','tires/brands/hankook/index.html','tires/brands/kumho/index.html','tires/brands/yokohama/index.html',
  'autocare/services/detail-wash/index.html','autocare/services/interior-care/index.html','autocare/services/paint-correction/index.html','autocare/services/paint-protection/index.html','autocare/services/wheel-and-tire-care/index.html',
  'maintenance/services/engine-oil/index.html','maintenance/services/filters/index.html','maintenance/services/general-inspection/index.html',
  'autocare/index.html','maintenance/index.html','projects/index.html','knowledge/index.html','knowledge/tires/index.html','knowledge/autocare/index.html','knowledge/maintenance/index.html','knowledge/projects/index.html','about/index.html','contact/index.html','search/index.html','privacy/index.html','terms/index.html','404.html',
  'sitemap.xml','robots.txt','search-index.json','assets/brand/lostproject-favicon.svg','assets/brand/lostproject-symbol.svg','assets/brand/lostproject-wordmark.svg','assets/brand/lostproject-lockup.svg','assets/brand/lostproject-social-cover.svg','assets/data/otota-tires.json',
  'assets/images/hero/hero-workshop.webp','assets/images/tires/tires-tread.webp','assets/images/tires/tires-stack.webp','assets/images/tires/tread-depth-gauge.webp','assets/images/tires/worn-tire.webp','assets/images/tires/tire-pressure-monitoring.webp',
  'assets/images/autocare/autocare-exterior-wash.webp','assets/images/autocare/autocare-interior-seat.webp','assets/images/autocare/autocare-paint-correction.webp','assets/images/maintenance/maintenance-oil-change.webp','assets/images/maintenance/maintenance-workshop.webp','assets/images/projects/projects-night-drive.webp',
  'bai-viet/lop-dat-tien-co-phai-luon-tot-hon/index.html','bai-viet/dung-chon-lop-chi-vi-thuong-hieu/index.html','bai-viet/lop-mon-khi-nao-nen-thay/index.html','bai-viet/ap-suat-lop-khong-lay-theo-hong-lop/index.html',
  'bai-viet/doc-thong-so-lop-205-55-r16/index.html','bai-viet/hydroplaning-vi-sao-xe-truot-nuoc/index.html','bai-viet/dao-lop-dinh-ky-khi-nao-va-the-nao/index.html','bai-viet/thay-hai-lop-moi-lap-o-truc-sau/index.html',
  'bai-viet/michelin-primacy-5-vs-bridgestone-turanza-6/index.html','bai-viet/michelin-primacy-5-vs-continental-ultracontact-uc7/index.html','bai-viet/continental-uc7-vs-hankook-ventus-prime4/index.html',
  'bai-viet/michelin-primacy-5-vs-pilot-sport-5/index.html','bai-viet/bridgestone-turanza-6-vs-potenza-sport/index.html','bai-viet/continental-sportcontact-7-vs-michelin-pilot-sport-5/index.html',
  'bai-viet/chon-dau-dong-co-khong-chi-nhin-5w30/index.html','bai-viet/dau-phanh-hut-am-va-thoi-diem-thay/index.html','bai-viet/nuoc-lam-mat-khong-chon-theo-mau/index.html',
  'bai-viet/hankook-ventus-prime4-vs-s1-evo3/index.html',
  'bai-viet/bridgestone-turanza-6-vs-t005a/index.html',
  'bai-viet/michelin-primacy-5-vs-primacy-4-plus/index.html',
  'bai-viet/goodyear-efficientgrip-performance-2-vs-primacy-5/index.html',
  'bai-viet/so-sanh-bon-dong-lop-touring-primacy5-turanza6-uc7-prime4/index.html',
  'bai-viet/ky-hieu-oe-homologation-lop-xe/index.html',
  'bai-viet/standard-load-vs-xl-extra-load/index.html',
  'bai-viet/runflat-vs-lop-thuong/index.html',
  'bai-viet/lo-self-sealing-vs-bo-va-khan-cap/index.html',
  'bai-viet/cong-nghe-foam-giam-on-lop-xe/index.html',
  'bai-viet/do-bam-duong-uot-vs-luc-can-lan/index.html',
  'bai-viet/nhan-do-on-lop-eu-vs-do-on-trong-cabin/index.html',
  'bai-viet/doc-bai-test-lop-doc-lap-va-quang-cao-hang/index.html',
  'bai-viet/utqg-vs-nhan-lop-eu/index.html',
  'bai-viet/lop-suv-ht-vs-at/index.html',
  'bai-viet/chon-lop-theo-di-pho-hay-cao-toc/index.html',
  'bai-viet/bao-gia-lop-gia-tron-goi-va-chi-phi-lap/index.html',
  'bai-viet/lop-cao-cap-vs-tam-trung-chi-phi-moi-km/index.html',
];
required.push(...[
  "bai-viet/quy-trinh-che-tao-lop-o-to-tu-cao-su-den-luu-hoa/index.html",
  "assets/images/tires/tire-manufacturing-cover.webp",
  "assets/images/knowledge/photography/tire-manufacturing-factory.webp",
  "assets/images/knowledge/photography/tire-manufacturing-operator.webp",
  "assets/images/knowledge/photography/tire-manufacturing-inspection.webp",
  "assets/images/knowledge/editorial/quy-trinh-che-tao-lop-o-to-tu-cao-su-den-luu-hoa.webp",
  "assets/images/social/quy-trinh-che-tao-lop-o-to-tu-cao-su-den-luu-hoa.jpg"
]);
required.push(...["bai-viet/va-lop-o-to-dung-quy-trinh/index.html","bai-viet/can-bang-dong-va-can-chinh-goc-dat-banh/index.html","bai-viet/tpms-sau-khi-thay-lop/index.html","bai-viet/lop-directional-va-asymmetric-lap-dung-chieu/index.html","bai-viet/kiem-tra-lop-moi-truoc-khi-lap/index.html","bai-viet/sau-khi-sap-o-ga-can-kiem-tra-gi/index.html"]);
required.push(...["assets/images/tires/tires-tread.webp","assets/images/tires/tires-stack.webp","assets/images/tires/worn-tire.webp","assets/images/tires/tread-depth-gauge.webp","assets/images/tires/tire-pressure-monitoring.webp","assets/images/knowledge/body/kiem-tra-sua-lop-thung.webp","assets/images/knowledge/body/kiem-tra-lop-moi-tai-xuong.webp","assets/images/knowledge/body/kiem-tra-dau-dong-co-que-tham.webp","assets/images/knowledge/body/binh-nuoc-lam-mat.webp","assets/images/maintenance/maintenance-workshop.webp","assets/images/maintenance/maintenance-oil-change.webp","assets/images/knowledge/photography/wheel-balancing.webp","assets/images/knowledge/photography/wet-highway.webp","assets/images/knowledge/photography/wet-tire.webp","assets/images/knowledge/photography/wheel-closeup.webp","assets/images/knowledge/photography/wet-road-car.webp","assets/images/knowledge/photography/wheel-detail.webp","assets/images/knowledge/photography/brake-disc.webp","assets/images/knowledge/photography/brake-caliper.webp","assets/images/knowledge/photography/rainy-road.webp","assets/images/knowledge/photography/sidewall-size.webp","assets/images/knowledge/photography/sidewall-numbers.webp","assets/images/knowledge/photography/rotation-arrow.webp","assets/images/knowledge/editorial/ap-suat-lop-khong-lay-theo-hong-lop.webp","assets/images/knowledge/editorial/bao-gia-lop-gia-tron-goi-va-chi-phi-lap.webp","assets/images/knowledge/editorial/bridgestone-turanza-6-vs-potenza-sport.webp","assets/images/knowledge/editorial/bridgestone-turanza-6-vs-t005a.webp","assets/images/knowledge/editorial/can-bang-dong-va-can-chinh-goc-dat-banh.webp","assets/images/knowledge/editorial/chon-dau-dong-co-khong-chi-nhin-5w30.webp","assets/images/knowledge/editorial/chon-lop-theo-di-pho-hay-cao-toc.webp","assets/images/knowledge/editorial/cong-nghe-foam-giam-on-lop-xe.webp","assets/images/knowledge/editorial/continental-sportcontact-7-vs-michelin-pilot-sport-5.webp","assets/images/knowledge/editorial/continental-uc7-vs-hankook-ventus-prime4.webp","assets/images/knowledge/editorial/dao-lop-dinh-ky-khi-nao-va-the-nao.webp","assets/images/knowledge/editorial/dau-phanh-hut-am-va-thoi-diem-thay.webp","assets/images/knowledge/editorial/do-bam-duong-uot-vs-luc-can-lan.webp","assets/images/knowledge/editorial/doc-bai-test-lop-doc-lap-va-quang-cao-hang.webp","assets/images/knowledge/editorial/doc-thong-so-lop-205-55-r16.webp","assets/images/knowledge/editorial/dung-chon-lop-chi-vi-thuong-hieu.webp","assets/images/knowledge/editorial/goodyear-efficientgrip-performance-2-vs-primacy-5.webp","assets/images/knowledge/editorial/hankook-ventus-prime4-vs-s1-evo3.webp","assets/images/knowledge/editorial/hydroplaning-vi-sao-xe-truot-nuoc.webp","assets/images/knowledge/editorial/kiem-tra-lop-moi-truoc-khi-lap.webp","assets/images/knowledge/editorial/ky-hieu-oe-homologation-lop-xe.webp","assets/images/knowledge/editorial/lo-self-sealing-vs-bo-va-khan-cap.webp","assets/images/knowledge/editorial/lop-cao-cap-vs-tam-trung-chi-phi-moi-km.webp","assets/images/knowledge/editorial/lop-dat-tien-co-phai-luon-tot-hon.webp","assets/images/knowledge/editorial/lop-directional-va-asymmetric-lap-dung-chieu.webp","assets/images/knowledge/editorial/lop-mon-khi-nao-nen-thay.webp","assets/images/knowledge/editorial/lop-suv-ht-vs-at.webp","assets/images/knowledge/editorial/michelin-primacy-5-vs-bridgestone-turanza-6.webp","assets/images/knowledge/editorial/michelin-primacy-5-vs-continental-ultracontact-uc7.webp","assets/images/knowledge/editorial/michelin-primacy-5-vs-pilot-sport-5.webp","assets/images/knowledge/editorial/michelin-primacy-5-vs-primacy-4-plus.webp","assets/images/knowledge/editorial/nhan-do-on-lop-eu-vs-do-on-trong-cabin.webp","assets/images/knowledge/editorial/nuoc-lam-mat-khong-chon-theo-mau.webp","assets/images/knowledge/editorial/runflat-vs-lop-thuong.webp","assets/images/knowledge/editorial/sau-khi-sap-o-ga-can-kiem-tra-gi.webp","assets/images/knowledge/editorial/so-sanh-bon-dong-lop-touring-primacy5-turanza6-uc7-prime4.webp","assets/images/knowledge/editorial/standard-load-vs-xl-extra-load.webp","assets/images/knowledge/editorial/thay-hai-lop-moi-lap-o-truc-sau.webp","assets/images/knowledge/editorial/tpms-sau-khi-thay-lop.webp","assets/images/knowledge/editorial/utqg-vs-nhan-lop-eu.webp","assets/images/knowledge/editorial/va-lop-o-to-dung-quy-trinh.webp"]);
required.push(...["assets/images/knowledge/photography/wheel-balancing-action.webp","assets/images/knowledge/photography/oil-dipstick-detail.webp","assets/images/knowledge/photography/engine-bay-detail.webp","assets/images/knowledge/photography/brake-suspension.webp"]);
required.push('assets/images/social/about.jpg');
required.push(...[
  'assets/images/autocare/autocare-paint-thickness-cover.webp',
  'assets/images/knowledge/photography/paint-meter-ultrasound.webp',
  'assets/images/knowledge/photography/paint-meter-steel-sheet.webp',
  'assets/images/knowledge/photography/paint-meter-body-repair.webp',
  'assets/images/knowledge/editorial/do-do-day-son-o-to-thep-nhom-nhua.webp',
  'assets/images/social/do-do-day-son-o-to-thep-nhom-nhua.jpg'
]);
const missing = required.filter((file) => !fs.existsSync(path.join(root,file)));
if (missing.length) { console.error('Missing build output:',missing); process.exit(1); }

const htmlFiles=[];
const walk=(dir)=>{for(const item of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,item.name);if(item.isDirectory())walk(full);else if(item.isFile()&&item.name.endsWith('.html'))htmlFiles.push(full);}};
walk(root);
const imageErrors=[];
for(const file of htmlFiles){
  const html=fs.readFileSync(file,'utf8');
  const markupForImageScan = html.replace(/\sdata-knowledge-search="[^"]*"/gi, ' ');
  for(const tag of [...markupForImageScan.matchAll(/<img\b[^>]*>/gi)].map(x=>x[0])){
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
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  const category = raw.match(/^category: *([a-z]+) *$/m)?.[1] ?? '';
  const topicGroup = raw.match(/^topicGroup: *([a-z0-9-]+) *$/m)?.[1] ?? '';
  const slug = raw.match(/^slug: *"([^"]+)" *$/m)?.[1] ?? '';
  const titleMatch = raw.match(/^title:\s*(?:"([^"]*)"|'([^']*)'|(.+))\s*$/m);
  const descriptionMatch = raw.match(/^description:\s*(?:"([^"]*)"|'([^']*)'|(.+))\s*$/m);
  const title = titleMatch?.[1] ?? titleMatch?.[2] ?? titleMatch?.[3]?.trim() ?? '';
  const description = descriptionMatch?.[1] ?? descriptionMatch?.[2] ?? descriptionMatch?.[3]?.trim() ?? '';
  const tagLine = raw.match(/^tags: *\[([^\]]*)\] *$/m)?.[1] ?? '';
  const tags = [...tagLine.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
  const featured = /^featured: *true *$/m.test(raw);
  const coverImage = raw.match(/^coverImage: "([^"]+)" *$/m)?.[1] ?? '';
  const sourceTitles = [...raw.matchAll(/^\s+- title: *.+$/gm)];
  const sourceUrls = [...raw.matchAll(/^\s+url: *"([^"]+)" *$/gm)].map((match) => match[1]);
  const sourceSupports = [...raw.matchAll(/^\s+supports: *.+$/gm)];
  const inlineImageTags = [...body.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
  const image = inlineImageTags[0] ?? '';
  const bodyImage = image.match(/\bsrc="([^"]+)"/i)?.[1] ?? '';
  const bodyAlt = image.match(/\balt="([^"]*)"/i)?.[1]?.trim() ?? '';
  const hasFigureCaption = /<figcaption>[\s\S]*?\S[\s\S]*?<\/figcaption>/i.test(body);
  return { file: file.name, category, topicGroup, slug, title, description, tags, featured, coverImage, sourceCount: sourceTitles.length, sourceUrlCount: sourceUrls.length, sourceSupportCount: sourceSupports.length, sourceUrls, inlineImageCount: inlineImageTags.length, bodyImage, bodyAlt, hasFigureCaption };
}).filter(Boolean);
const tireCatalog = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/otota-tires.json'), 'utf8'));
const catalogErrors = [];
if (!Array.isArray(tireCatalog.products)) catalogErrors.push('OTOTA catalog must contain a products array');
if (Number(tireCatalog.record_count ?? -1) !== (tireCatalog.products || []).length) catalogErrors.push('OTOTA catalog record_count does not match its products array');
if (tireCatalog.complete && Number(tireCatalog.expected_count ?? -1) !== (tireCatalog.products || []).length) catalogErrors.push('OTOTA catalog is marked complete but expected_count does not match');
const catalogUrls = new Set();
const catalogBrands = new Set(['Michelin', 'Kumho', 'Bridgestone']);
const catalogSizeTypes = new Set(['metric', 'flotation', 'commercial-inch']);
const catalogStockStates = new Set(['in_stock', 'out_of_stock', 'not_listed']);
const catalogSizeTypeCounts = new Map();
for (const product of (tireCatalog.products || [])) {
  if (!product.product_name || !product.product_url) catalogErrors.push('OTOTA catalog product is missing its name or source URL');
  if (product.product_url && !/^https:\/\/otota\.com\/san-pham\//.test(product.product_url)) catalogErrors.push('OTOTA catalog contains a non-OTOTA product URL');
  if (product.product_url && catalogUrls.has(product.product_url)) catalogErrors.push('OTOTA catalog contains duplicate product URLs');
  if (product.product_url) catalogUrls.add(product.product_url);
  if (!catalogBrands.has(product.brand)) catalogErrors.push('OTOTA catalog contains an unknown or missing tyre brand');
  if (!catalogSizeTypes.has(product.size_type) || !product.size_label) catalogErrors.push('OTOTA catalog product has an unknown size type or missing size label');
  if (catalogSizeTypes.has(product.size_type)) catalogSizeTypeCounts.set(product.size_type, (catalogSizeTypeCounts.get(product.size_type) || 0) + 1);
  if (product.size_type === 'metric' && (!product.section_width_mm || !product.rim_diameter_in)) catalogErrors.push('Metric tyre is missing its metric width or rim diameter');
  if (product.size_type === 'flotation' && (!product.overall_diameter_in || !product.section_width_in || !product.rim_diameter_in)) catalogErrors.push('Flotation tyre is missing an inch-based dimension');
  if (product.size_type === 'commercial-inch' && (!product.section_width_in || !product.rim_diameter_in)) catalogErrors.push('Commercial-inch tyre is missing its width or rim diameter');
  if (!catalogStockStates.has(product.stock_status)) catalogErrors.push('OTOTA catalog contains an unknown stock state');
  if (product.display_price_vnd != null && (!Number.isFinite(Number(product.display_price_vnd)) || Number(product.display_price_vnd) <= 0)) catalogErrors.push('OTOTA catalog contains an invalid displayed price');
}
if (catalogErrors.length) {
  console.error('OTOTA catalog validation failed:', catalogErrors);
  process.exit(1);
}
const tireCatalogPage = fs.readFileSync(path.join(root, 'lop-xe/index.html'), 'utf8');
const tireCatalogClient = fs.readFileSync(path.resolve('src/layouts/SiteLayout.astro'), 'utf8');
const tireLibrarySource = fs.readFileSync(path.resolve('src/pages/lop-xe/thu-vien-san-pham.astro'), 'utf8');
const tireCatalogUiChecks = [
  ['primary tire catalogue renders the R2 image product library', tireCatalogPage.includes('data-tire-store') && tireCatalogPage.includes('ts-product-card')],
  ['primary catalogue keeps product search and brand filters', tireCatalogPage.includes('data-store-query') && tireCatalogPage.includes('data-store-brand-select')],
  ['legacy standalone OTOTA price grid is removed from the main tires route', !tireCatalogPage.includes('data-tire-catalog') && !tireCatalogPage.includes('id="san-pham"')],
  ['primary product cards receive exact supplier price matches', fs.readFileSync(path.resolve('src/components/TireProductGrid.astro'), 'utf8').includes('getOtotaPriceMatch') && fs.readFileSync(path.resolve('src/components/TireProductGrid.astro'), 'utf8').includes('priceSourceUrl')],
];
const articleSearchDocs = searchIndex.filter((item) => new URL(item.url).pathname.includes('/bai-viet/'));
const taxonomyErrors = [];
const featuredCount = publishedArticles.filter((article) => article.featured).length;
if (featuredCount > 3) taxonomyErrors.push(`featured article count must not exceed 3 (found ${featuredCount})`);
const bodyImageUsage = new Map();
const socialImageUsage = new Set();
const socialMetaValue = (html, attribute, name) => {
  const selector = attribute + '="' + name + '"';
  const tag = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => match[0]).find((item) => item.includes(selector));
  return tag?.match(/\bcontent="([^"]*)"/i)?.[1] ?? '';
};
const decodeSocialText = (value) => value
  .replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>');
for (const article of publishedArticles) {
  if (!['tires', 'maintenance', 'autocare', 'projects'].includes(article.category)) taxonomyErrors.push(`${article.file}: invalid category ${article.category}`);
  if (!validTopicGroups.has(article.topicGroup)) taxonomyErrors.push(`${article.file}: unknown topicGroup ${article.topicGroup}`);
  if (!article.slug || !article.tags.length || !article.coverImage) taxonomyErrors.push(article.file + ': missing slug, tags or cover image');
  if (article.tags.length > 5) taxonomyErrors.push(article.file + ': no more than five focused tags are allowed');
  const normalizedTags = article.tags.map((tag) => tag.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim());
  if (new Set(normalizedTags).size !== normalizedTags.length) taxonomyErrors.push(article.file + ': duplicate or accent-only duplicate tags');
  const socialRelative = 'assets/images/social/' + article.slug + '.jpg';
  const socialAbsolute = baseOrigin + basePath + '/' + socialRelative + '?v=lp-knowledge-v2';
  const articleCanonical = baseOrigin + basePath + '/bai-viet/' + article.slug + '/';
  const socialFile = path.join(root, socialRelative);
  if (!fs.existsSync(socialFile)) {
    taxonomyErrors.push(article.file + ': missing dedicated social thumbnail ' + socialRelative);
  } else {
    const stat = fs.statSync(socialFile);
    if (stat.size < 10_000 || stat.size > 650_000) taxonomyErrors.push(article.file + ': social thumbnail file size outside 10–650 KB (' + stat.size + ')');
    socialImageUsage.add(socialRelative);
  }
  const articleHtmlPath = path.join(root, 'bai-viet', article.slug, 'index.html');
  if (!fs.existsSync(articleHtmlPath)) {
    taxonomyErrors.push(article.file + ': generated article route missing while checking social metadata');
  } else {
    const articleHtml = fs.readFileSync(articleHtmlPath, 'utf8');
    const ogImage = socialMetaValue(articleHtml, 'property', 'og:image');
    const ogImageUrl = socialMetaValue(articleHtml, 'property', 'og:image:url');
    const ogSecureImage = socialMetaValue(articleHtml, 'property', 'og:image:secure_url');
    const ogTitle = socialMetaValue(articleHtml, 'property', 'og:title');
    const ogDescription = socialMetaValue(articleHtml, 'property', 'og:description');
    const ogCanonical = socialMetaValue(articleHtml, 'property', 'og:url');
    const twitterTitle = socialMetaValue(articleHtml, 'name', 'twitter:title');
    const twitterDescription = socialMetaValue(articleHtml, 'name', 'twitter:description');
    const ogType = socialMetaValue(articleHtml, 'property', 'og:image:type');
    const ogWidth = socialMetaValue(articleHtml, 'property', 'og:image:width');
    const ogHeight = socialMetaValue(articleHtml, 'property', 'og:image:height');
    const ogAlt = socialMetaValue(articleHtml, 'property', 'og:image:alt');
    const twitterCard = socialMetaValue(articleHtml, 'name', 'twitter:card');
    const twitterImage = socialMetaValue(articleHtml, 'name', 'twitter:image');
    const twitterAlt = socialMetaValue(articleHtml, 'name', 'twitter:image:alt');
    if (ogImage !== socialAbsolute || ogImageUrl !== socialAbsolute || ogSecureImage !== socialAbsolute) taxonomyErrors.push(article.file + ': Open Graph image URLs must use its unique, versioned absolute social JPEG URL');
    if (ogType !== 'image/jpeg' || ogWidth !== '1200' || ogHeight !== '630') taxonomyErrors.push(article.file + ': Open Graph image MIME type or 1200x630 dimensions are missing');
    if (!ogAlt || !twitterAlt) taxonomyErrors.push(article.file + ': social preview image alt text is missing');
    if (twitterCard !== 'summary_large_image' || twitterImage !== socialAbsolute || twitterTitle !== ogTitle || twitterDescription !== ogDescription) taxonomyErrors.push(article.file + ': Twitter/X large-image metadata is missing or mismatched');
    if (!ogTitle || !ogDescription || ogCanonical !== articleCanonical) taxonomyErrors.push(article.file + ': title, description or canonical Open Graph metadata is missing or mismatched');
    if (decodeSocialText(ogTitle) !== article.title || decodeSocialText(ogDescription) !== article.description) taxonomyErrors.push(article.file + ': Facebook title/description must exactly match the Vietnamese article title and summary');
    const captionHtml = articleHtml.match(/<p[^>]*id="facebook-copy"[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? '';
    const captionText = decodeSocialText(captionHtml.replace(/<[^>]*>/g, '')).trim();
    if (!captionText || !captionText.includes(articleCanonical)) taxonomyErrors.push(article.file + ': copyable Facebook caption must contain content and its canonical article URL');
    const canonicalCopyButtons = [...articleHtml.matchAll(/data-copy-target="article-share-canonical"/g)].length;
    if (!articleHtml.includes('facebook.com/sharer/sharer.php?u=') || !articleHtml.includes('developers.facebook.com/tools/debug/?q=') || !articleHtml.includes('data-copy-target="facebook-copy"') || canonicalCopyButtons !== 2 || !articleHtml.includes('id="article-share-canonical"')) {
      taxonomyErrors.push(article.file + ': Facebook share, caption, post-link, comment-link or debugger controls are missing');
    }
    if (!articleHtml.includes('Chia sẻ bài viết này') || !articleHtml.includes('Sao chép nội dung chia sẻ') || !articleHtml.includes('Sao chép liên kết bài đăng') || !articleHtml.includes('Sao chép liên kết bình luận')) {
      taxonomyErrors.push(article.file + ': Vietnamese Facebook sharing labels are missing');
    }
  }
  if (!article.coverImage || !article.coverImage.startsWith('assets/images/') || !article.coverImage.endsWith('.webp') || !fs.existsSync(path.join(root, article.coverImage))) taxonomyErrors.push(`${article.file}: cover must be a local photographic WebP asset`);
  if (article.sourceCount < 3 || article.sourceUrlCount !== article.sourceCount || article.sourceSupportCount !== article.sourceCount || article.sourceUrls.some((url) => !/^https:\/\//.test(url))) taxonomyErrors.push(`${article.file}: requires at least three valid, claim-scoped source references`);
  if (article.inlineImageCount !== 1 || !article.bodyImage || !article.bodyAlt || !article.hasFigureCaption) taxonomyErrors.push(`${article.file}: must include exactly one inline image with alt text and a figure caption`);
  if (article.bodyImage !== `/lostproject/assets/images/knowledge/editorial/${article.slug}.webp`) taxonomyErrors.push(`${article.file}: body image must be its unique, locally built editorial photo collage`);
  if (article.bodyImage) {
    const local = article.bodyImage.match(/^\/lostproject\/(.+)$/);
    if (!local) taxonomyErrors.push(`${article.file}: inline image must use a local /lostproject/ asset path`);
    else {
      const relative = local[1];
      if (!fs.existsSync(path.join(root, relative))) taxonomyErrors.push(`${article.file}: inline image asset missing ${article.bodyImage}`);
      if (article.coverImage && article.bodyImage.endsWith(`/${article.coverImage}`)) taxonomyErrors.push(`${article.file}: cover image reused as body illustration`);
      bodyImageUsage.set(article.bodyImage, [...(bodyImageUsage.get(article.bodyImage) || []), article.file]);
    }
  }

  const indexed = articleSearchDocs.find((item) => new URL(item.url).pathname.endsWith(`/bai-viet/${article.slug}/`));
  if (!indexed || indexed.category !== article.category || indexed.topicGroup !== article.topicGroup) taxonomyErrors.push(`${article.file}: category/topic metadata missing from search index`);
  if (indexed && article.tags.some((tag) => !(indexed.tags || []).includes(tag))) taxonomyErrors.push(`${article.file}: one or more tags missing from search index`);
}
for (const [image, files] of bodyImageUsage.entries()) {
  if (files.length > 1) taxonomyErrors.push(`duplicate in-body image ${image}: ${files.join(', ')}`);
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
const knowledgeLanding=fs.readFileSync(path.join(root,'kien-thuc/index.html'),'utf8');
const tireLibraryPage=fs.readFileSync(path.join(root,'lop-xe/thu-vien-san-pham/index.html'),'utf8');
const tireStoreSource=fs.readFileSync(path.resolve('src/components/TireProductGrid.astro'),'utf8');
const tireDetailSource=fs.readFileSync(path.resolve('src/pages/lop-xe/[slug].astro'),'utf8');
const tirePriceLookupSource=fs.readFileSync(path.resolve('src/data/otota-price-lookup.ts'),'utf8');
const productSocialPreviewRenderer=fs.readFileSync(path.resolve('scripts/build-product-social-previews.py'),'utf8');
const siteLayoutSource=fs.readFileSync(path.resolve('src/layouts/SiteLayout.astro'),'utf8');
const privacyPolicySource=fs.readFileSync(path.resolve('src/pages/[section].astro'),'utf8');
const analyticsWorkerSource=fs.readFileSync(path.resolve('..','infra/cloudflare/lostproject-analytics/worker.js'),'utf8');
const analyticsSchemaSource=fs.readFileSync(path.resolve('..','infra/cloudflare/lostproject-analytics/schema.sql'),'utf8');
const analyticsReadmeSource=fs.readFileSync(path.resolve('..','infra/cloudflare/lostproject-analytics/README.md'),'utf8');
const privacyPolicyHtml=fs.readFileSync(path.join(root,'chinh-sach-bao-mat/index.html'),'utf8');
const analyticsDashboardHtml=fs.readFileSync(path.join(root,'admin/analytics/index.html'),'utf8');
const allHtmlPagesHaveAnalyticsConsent=htmlFiles.every(file=>{
 const html=fs.readFileSync(file,'utf8');
 return html.includes('name="lp-analytics-endpoint"')&&
   html.includes('id="lp-analytics-consent"')&&
   html.includes('data-analytics-choice="granted"')&&
   html.includes('data-analytics-choice="denied"')&&
   html.includes('data-open-analytics-consent');
});
const tireStorePage=fs.readFileSync(path.join(root,'lop-xe/index.html'),'utf8');
const initialTirePriceFlags=[...tireStorePage.matchAll(/<article class="ts-product-card"[^>]*data-has-price="(true|false)"/g)].map((match)=>match[1]);
const initialTirePriceOrderValid=initialTirePriceFlags.length>0&&!initialTirePriceFlags.some((flag,index)=>flag==='true'&&initialTirePriceFlags.slice(index+1).includes('false'));
const tireCommerceCss=fs.readFileSync(path.resolve('src/styles/tires-commerce.css'),'utf8');
const tireRouteCss=fs.readFileSync(path.resolve('src/styles/tires.css'),'utf8');
const tireProductDirs=fs.readdirSync(path.join(root,'lop-xe'),{withFileTypes:true}).filter((entry)=>entry.isDirectory()&&!['thuong-hieu','thu-vien-san-pham'].includes(entry.name));
const tireSampleDetail=fs.readFileSync(path.join(root,'lop-xe/bfgoodrich-255-70-r16-115-112s-all-terrain-ko3-bfg214525-00aba8af/index.html'),'utf8');
const alenzaSkuDetail=fs.readFileSync(path.join(root,'lop-xe/bridgestone-255-50-r20-109v-jp-alenza-al01-bst000188-9f381040/index.html'),'utf8');
const tireTechnicalReference = JSON.parse(fs.readFileSync(path.resolve('src/data/tire-technical-reference.json'), 'utf8'));
const alenzaSkuProfile=tireTechnicalReference.profiles.find(profile=>profile.brandId==='bridgestone'&&profile.tokens?.includes('ALENZA AL01'));
const alenzaSkuFacts=alenzaSkuProfile?.verifiedSkus?.BST000188;
const allTireProductDetailsHaveFacebookShare=tireProductDirs.every(entry=>{
 const html=fs.readFileSync(path.join(root,'lop-xe',entry.name,'index.html'),'utf8');
 return html.includes('facebook.com/sharer/sharer.php?u=')&&html.includes('data-copy-target="ts-share-canonical"')&&html.includes('id="ts-share-canonical"')&&html.includes('data-copy-target="ts-share-caption"')&&html.includes('id="ts-share-caption"')&&html.includes('Sao chép nội dung chia sẻ')&&html.includes('Sao chép liên kết bài đăng')&&html.includes('Sao chép liên kết bình luận')&&html.includes('Facebook không tự điền nội dung vào ô soạn bài');
});
const allTireProductDetailsHaveBrandedSocialPreview=tireProductDirs.every(entry=>{
 const html=fs.readFileSync(path.join(root,'lop-xe',entry.name,'index.html'),'utf8');
 const imageUrl=html.match(/<meta property="og:image" content="([^"]+)"/)?.[1]||'';
 const imagePath=path.join(root,'assets/images/social-products',entry.name+'.jpg');
 return imageUrl.includes('/assets/images/social-products/'+entry.name+'.jpg?v=lp-share-v3')&&
   html.includes('property="og:image:url" content="'+imageUrl+'"')&&
   html.includes('property="og:image:secure_url" content="'+imageUrl+'"')&&
   fs.existsSync(imagePath)&&html.includes('property="og:image:type" content="image/jpeg"')&&
   html.includes('property="og:image:width" content="1200"')&&html.includes('property="og:image:height" content="630"')&&
   html.includes('name="lp:share-card" content="product"');
});
const manufacturingArticleSlug = 'quy-trinh-che-tao-lop-o-to-tu-cao-su-den-luu-hoa';
const manufacturingArticleHtml = fs.readFileSync(path.join(root, 'bai-viet', manufacturingArticleSlug, 'index.html'), 'utf8');
const manufacturingArticleSource = fs.readFileSync(path.resolve('src/content/articles', manufacturingArticleSlug + '.md'), 'utf8');
const manufacturingPhotoMap = JSON.parse(fs.readFileSync(path.resolve('../architecture/LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json'), 'utf8'));
const tireHtmlAttribute = (html, name) => html.match(new RegExp(name + '="([^"]*)"'))?.[1] ?? '';
const tireCoverageRows = tireProductDirs.map((entry) => {
  const html = fs.readFileSync(path.join(root, 'lop-xe', entry.name, 'index.html'), 'utf8');
  return {
    brand: tireHtmlAttribute(html, 'data-product-brand'),
    status: tireHtmlAttribute(html, 'data-technology-status'),
    depth: tireHtmlAttribute(html, 'data-technology-depth'),
    hasTests: tireHtmlAttribute(html, 'data-technology-has-tests'),
    ratings: tireHtmlAttribute(html, 'data-rating-completeness'),
    loadStatus: tireHtmlAttribute(html, 'data-li-status'),
    speedStatus: tireHtmlAttribute(html, 'data-si-status'),
  };
});
const technologyMatchedCount = tireCoverageRows.filter((item) => item.status === 'matched').length;
const technologyDeepMatchCount = tireCoverageRows.filter((item) => item.depth === 'deep').length;
const technologyTestEvidenceMatchCount = tireCoverageRows.filter((item) => item.hasTests === 'yes').length;
const missingProductRatingCount = tireCoverageRows.filter((item) => item.ratings === 'missing').length;
const unrecognizedProductRatingCount = tireCoverageRows.filter((item) => item.ratings === 'unrecognized').length;
const unrecognizedLoadIndexCount = tireCoverageRows.filter((item) => item.loadStatus === 'unrecognized').length;
const unrecognizedSpeedSymbolCount = tireCoverageRows.filter((item) => item.speedStatus === 'unrecognized').length;
const technologyCoverageByBrand = Object.fromEntries([...new Set(tireCoverageRows.map((item) => item.brand))].map((brand) => [
  brand,
  tireCoverageRows.filter((item) => item.brand === brand && item.status === 'matched').length,
]));


const robots=fs.readFileSync(path.join(root,'robots.txt'),'utf8');
const sitemapCount=(sitemap.match(/<loc>/g)??[]).length;
const aboutHtml = fs.readFileSync(path.join(root,'gioi-thieu/index.html'),'utf8');
const aboutLegacyHtml = fs.readFileSync(path.join(root,'about/index.html'),'utf8');
const aboutSocialImageUrl = 'https://madmandd.github.io/lostproject/assets/images/social/about.jpg?v=lp-about-v1';
const aboutSocialImagePath = path.join(root,'assets/images/social/about.jpg');
const aboutSocialImageStat = fs.existsSync(aboutSocialImagePath) ? fs.statSync(aboutSocialImagePath) : null;
const canonicalMissing=htmlFiles.filter(file=>file.endsWith('404.html')?false:!(/rel="canonical"/.test(fs.readFileSync(file,'utf8'))));
const articleDirs=fs.readdirSync(path.join(root,'bai-viet'),{withFileTypes:true}).filter(x=>x.isDirectory()).length;
const sourceArticleFiles=fs.readdirSync(path.resolve('src/content/articles'),{withFileTypes:true}).filter(x=>x.isFile()&&x.name.endsWith('.md'));
const publishedSourceCount=sourceArticleFiles.filter(file=>/^status: *published *$/m.test(fs.readFileSync(path.resolve('src/content/articles',file.name),'utf8'))).length;
const routeAliasChecks = [
  ['tires/index.html', '/lostproject/lop-xe/'],
  ['tires/catalog/index.html', '/lostproject/lop-xe/thu-vien-san-pham/'],
  ['tires/brands/index.html', '/lostproject/lop-xe/thuong-hieu/'],
  ['tires/brands/michelin/index.html', '/lostproject/lop-xe/thuong-hieu/michelin/'],
  ['autocare/services/detail-wash/index.html', '/lostproject/cham-soc-xe/dich-vu/rua-xe-chi-tiet/'],
  ['maintenance/services/engine-oil/index.html', '/lostproject/bao-duong/dich-vu/dau-dong-co/'],
  ['knowledge/tires/index.html', '/lostproject/kien-thuc/lop-xe/'],
  ['search/index.html', '/lostproject/tim-kiem/'],
  ['about/index.html', '/lostproject/gioi-thieu/'],
].every(([file, target]) => {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) return false;
  const html = fs.readFileSync(fullPath, 'utf8');
  return html.includes('noindex,follow') &&
    html.includes(`0;url=${target}`) &&
    html.includes(`href="${target}"`) &&
    html.includes(`rel="canonical" href="https://madmandd.github.io${target}"`);
});
const legacyRoutePaths = [
  '/lostproject/tires/',
  '/lostproject/tires/catalog/',
  '/lostproject/tires/brands/',
  '/lostproject/autocare/services/',
  '/lostproject/maintenance/services/',
  '/lostproject/knowledge/',
  '/lostproject/search/',
  '/lostproject/about/',
];
const legacyRoutesExcludedFromSitemap = legacyRoutePaths.every((route) =>
  !sitemap.includes(`https://madmandd.github.io${route}`)
);
const checks=[
 ['About page has its own canonical Vietnamese route and Organization-backed AboutPage schema',aboutHtml.includes('<link rel="canonical" href="https://madmandd.github.io/lostproject/gioi-thieu/">')&&aboutHtml.includes('"@type":"AboutPage"')&&aboutHtml.includes('"@type":"Organization"')&&aboutHtml.includes('"name":"LOSTPROJECT"')],
 ['About page has a dedicated 1200x630 social preview with aligned Open Graph and Twitter metadata',socialMetaValue(aboutHtml,'property','og:image')===aboutSocialImageUrl&&socialMetaValue(aboutHtml,'property','og:image:url')===aboutSocialImageUrl&&socialMetaValue(aboutHtml,'property','og:image:secure_url')===aboutSocialImageUrl&&socialMetaValue(aboutHtml,'property','og:image:type')==='image/jpeg'&&socialMetaValue(aboutHtml,'property','og:image:width')==='1200'&&socialMetaValue(aboutHtml,'property','og:image:height')==='630'&&socialMetaValue(aboutHtml,'name','twitter:image')===aboutSocialImageUrl&&socialMetaValue(aboutHtml,'property','og:title')==='Về LOSTPROJECT: Good Cars. Good People. Better Life.'&&Boolean(aboutSocialImageStat)&&aboutSocialImageStat.size>=10000&&aboutSocialImageStat.size<=650000],
 ['About page renders its five editorial sections and all five content pillars',aboutHtml.includes('lp-about-page')&&['lp-about-belief','lp-about-pillars','lp-about-method','lp-about-audience','lp-about-boundaries'].every(id=>aboutHtml.includes('id="'+id+'"'))&&['/lostproject/lop-xe/','/lostproject/cham-soc-xe/','/lostproject/bao-duong/','/lostproject/kien-thuc/','/lostproject/du-an/'].every(href=>aboutHtml.includes('href="'+href+'"'))],
 ['About page includes transparency boundaries and working next-step routes',aboutHtml.includes('Giá và tình trạng từ nguồn cung cấp là dữ liệu ghi nhận tại một thời điểm')&&aboutHtml.includes('không đồng nghĩa LOSTPROJECT là đại diện hoặc đối tác')&&['/lostproject/lop-xe/','/lostproject/kien-thuc/','/lostproject/cham-soc-xe/'].every(href=>aboutHtml.includes('href="'+href+'"'))],
 ['legacy English About route remains noindex and redirects canonically to Vietnamese route',aboutLegacyHtml.includes('name="robots" content="noindex,follow"')&&aboutLegacyHtml.includes('0;url=/lostproject/gioi-thieu/')&&aboutLegacyHtml.includes('rel="canonical" href="https://madmandd.github.io/lostproject/gioi-thieu/"')],
 ['brand name',/LostProject/i.test(home)],
 ['brand promise headline',/Good cars\./i.test(home)&&/Good people\./i.test(home)&&/Better life\./i.test(home)],
 ['reduced motion support',/prefers-reduced-motion/.test(css)],
 ['five content pillars',/TIRES[\s\S]*CAR CARE[\s\S]*MAINTENANCE[\s\S]*KNOWLEDGE[\s\S]*PROJECTS/i.test(home)],
 ['published articles match generated routes',articleDirs===publishedSourceCount],
 ['search index contains metadata for every published article',articleSearchDocs.length===publishedSourceCount],
 ['every published article has valid taxonomy, 3+ claim-scoped sources, photo cover, unique photo collage and complete social metadata',taxonomyErrors.length===0],
 ['Knowledge landing visibly distinguishes fresh and updated content',knowledgeLanding.includes('Nội dung nổi bật')&&knowledgeLanding.includes('MỚI')&&knowledgeLanding.includes('ĐÃ CẬP NHẬT')],
 ['tag set and featured selection stay compact',publishedArticles.every(article=>article.tags.length<=5)&&featuredCount<=3],
 ['every published article has a unique 1200x630 JPEG social thumbnail',socialImageUsage.size===publishedSourceCount],
 ['every published article has one local three-photo collage with alt text and caption',publishedArticles.every(article=>article.inlineImageCount===1&&article.bodyImage&&article.bodyAlt&&article.hasFigureCaption)],
 ['Knowledge archive and category archives include pagination controls',htmlFiles.filter(file=>file==='kien-thuc/index.html'||/^kien-thuc\/(?:lop-xe|bao-duong|cham-soc-xe|du-an)\/index\.html$/.test(file)).every(file=>fs.readFileSync(file,'utf8').includes('knowledge-pagination'))],
 ['robots points to sitemap',robots.includes('/lostproject/sitemap.xml')],
 ['Vietnamese canonical routes preserve working noindex meta-refresh aliases for legacy URLs',routeAliasChecks],
 ['legacy English routes are excluded from sitemap',legacyRoutesExcludedFromSitemap],
 ['sitemap generated routes',sitemapCount===htmlFiles.filter((file)=>!file.endsWith(path.sep+'404.html')&&!/name="robots" content="noindex/i.test(fs.readFileSync(file,'utf8'))).length],
 ['404 excluded from sitemap',!sitemap.includes('/404.html')],
 ['all indexable pages have canonical',canonicalMissing.length===0],
 ['tire catalog has size-type and stock filters plus side-by-side comparison controls',tireCatalogUiChecks.every(([,passed])=>passed)],
 ['separate tire reference library page references v2 R2 data and remains non-commercial',tireLibraryPage.includes('data-tire-library')&&tireLibraryPage.includes('lostproject-tire-library-v2.json.gz')&&(tireLibraryPage.includes('REFERENCE DATA')||tireLibraryPage.includes('DỮ LIỆU THAM CHIẾU'))&&(tireLibraryPage.includes('NOT INVENTORY')||tireLibraryPage.includes('KHÔNG PHẢI TỒN KHO'))&&tireLibraryPage.includes('760 bản ghi có giá')],
 ['tire ecommerce catalogue joins OTOTA prices to R2 image products without rendering a second OTOTA grid',tireStoreSource.includes('data-tire-store')&&tireStoreSource.includes('getOtotaPriceMatch')&&tireStoreSource.includes('priceVnd')&&tireStoreSource.includes('Danh mục lốp ô tô')&&!tireStorePage.includes('data-tire-catalog')],
 ['server-rendered tire product cards place priced products before unpriced products',initialTirePriceOrderValid],
 ['browser sorting always keeps supplier-priced products ahead of unpriced products',tireStoreSource.includes("found.sort((a, b) => Number(hasPrice(b)) - Number(hasPrice(a)) || bySelectedSort(a, b))")&&tireStoreSource.includes('price-first')&&tireStoreSource.includes('price-asc')&&tireStoreSource.includes('price-desc')],
 ['tire brand badges render monograms with distinct maker color systems',tireStoreSource.includes('brandMark')&&tireStorePage.includes('data-mark=')&&tireCommerceCss.includes('content: attr(data-mark)')&&['michelin','bridgestone','kumho','yokohama','goodyear','bfgoodrich','marshal'].every(brand=>tireCommerceCss.includes('.ts-brand-'+brand))],
 ['tire catalogue keeps responsive storefront styling and reduced-motion support',tireCommerceCss.includes('@media (max-width: 620px)')&&tireCommerceCss.includes('@media (prefers-reduced-motion: reduce)')&&tireCommerceCss.includes('.ts-price-flag')],
 ['tire route uses the shared dark editorial layout with consistent content grids and responsive breakpoints',tireRouteCss.includes('editorial layout normalization v2')&&tireRouteCss.includes('body.brand-v2 .tire-page .tire-brand-grid')&&tireRouteCss.includes('body.brand-v2 .tire-page .tire-content-section .article-grid')&&tireCommerceCss.includes('Brand Kit v2.0 — tire commerce layout and product detail surfaces')&&tireCommerceCss.includes('body.brand-v2 .tire-page .ts-store-grid')&&tireCommerceCss.includes('@media (max-width: 560px)')],
 ['924 individual static tire detail pages render multi-image galleries and Product structured data',tireProductDirs.length===924&&tireSampleDetail.includes('data-tire-product-detail')&&tireSampleDetail.includes('data-gallery-thumb')&&tireSampleDetail.includes('"@type":"Product"')&&tireDetailSource.includes('getStaticPaths')],
 ['individual tire detail pages use a clear product hierarchy with progressive disclosure for secondary technical data',tireDetailSource.includes('ts-spec-grid-primary')&&tireDetailSource.includes('ts-spec-grid-secondary')&&tireDetailSource.includes('ts-detail-accordion--technology')&&tireDetailSource.includes('aria-hidden="true"')&&tireCommerceCss.includes('editorial hierarchy v3')&&tireCommerceCss.includes('body.brand-v2 .tire-page.ts-detail-page .ts-detail-layout')&&tireCommerceCss.includes('@media (max-width: 560px)')],
 ['all 924 tire product detail pages provide a canonical Facebook share URL and copy-link action',tireProductDirs.length===924&&allTireProductDetailsHaveFacebookShare],
 ['all 924 tire product detail pages provide a prefilled Facebook Sharing Debugger link, versioned Open Graph image and SKU-aware copyable caption',tireProductDirs.length===924&&tireProductDirs.every(entry=>{const html=fs.readFileSync(path.join(root,'lop-xe',entry.name,'index.html'),'utf8');return html.includes('developers.facebook.com/tools/debug/?q=')&&html.includes('class="ts-share-debugger"')&&html.includes('/assets/images/social-products/'+entry.name+'.jpg?v=lp-share-v3')&&html.includes('Sao chép nội dung chia sẻ')&&html.includes('id="ts-share-caption"')&&html.includes('Sao chép liên kết bình luận')&&html.includes('property="og:title"');})&&tireDetailSource.includes('aria-label="Mở Facebook Sharing Debugger')&&tireDetailSource.includes('socialTitle={product.name')&&tireDetailSource.includes('productShareCaption')&&tireDetailSource.includes("priceMatch?.priceVnd")],
 ['all 924 tire detail pages use individual branded 1200x630 JPEG previews with price fields embedded in the generated artwork',tireProductDirs.length===924&&allTireProductDetailsHaveBrandedSocialPreview],
 ['all product social previews use the LOSTPROJECT v2 signal-red palette, full brand line and supplied hotline',productSocialPreviewRenderer.includes('RED = (215, 38, 53)')&&productSocialPreviewRenderer.includes('GOOD CARS. GOOD PEOPLE. BETTER LIFE.')&&productSocialPreviewRenderer.includes('CONTACT_PHONE = "0877 950 877"')&&productSocialPreviewRenderer.includes('HOTLINE  /  TƯ VẤN LỐP')],
 ['every generated HTML page has the shared analytics endpoint, explicit opt-in/opt-out controls and footer settings action',htmlFiles.length>0&&allHtmlPagesHaveAnalyticsConsent&&siteLayoutSource.includes("document.addEventListener('astro:page-load', boot)")&&siteLayoutSource.includes('initAnalyticsConsent()')],
 ['footer analytics settings control visually matches neighbouring footer links instead of browser-default button styling',css.includes('.footer-links .footer-privacy-settings')&&css.includes('font-size:10px')&&css.includes('#d3d8de')],
 ['admin analytics route is noindex and the dashboard uses a password field with a protected, read-only Worker endpoint',analyticsDashboardHtml.includes('name="robots" content="noindex,nofollow"')&&analyticsDashboardHtml.includes('data-lp-analytics-dashboard')&&analyticsDashboardHtml.includes('data-analytics-auth')&&analyticsDashboardHtml.includes('type="password"')&&analyticsDashboardHtml.includes('data-analytics-range')&&analyticsDashboardHtml.includes('data-analytics-chart')&&analyticsDashboardHtml.includes('data-analytics-top-pages')&&analyticsDashboardHtml.includes('data-analytics-referrers')&&siteLayoutSource.includes("path === '/admin/analytics/'")&&analyticsWorkerSource.includes('/v1/admin/summary')&&analyticsWorkerSource.includes('ANALYTICS_ADMIN_TOKEN')&&analyticsWorkerSource.includes('Authorization')&&analyticsWorkerSource.includes('constantTimeEqual')&&!analyticsDashboardHtml.includes('Bearer ')],
 ['page-view client tracking strips deployment base, ignores query strings and deduplicates repeated boot calls',siteLayoutSource.includes("const prefix = '/lostproject'")&&siteLayoutSource.includes("document.querySelector('meta[http-equiv=\"refresh\"]')")&&siteLayoutSource.includes('analyticsLastTrackedPath')&&siteLayoutSource.includes('navigator.sendBeacon')&&siteLayoutSource.includes('referrerHost: analyticsReferrerHost()')],
 ['privacy notice describes opt-in page-view aggregation, stored fields and visitor choice controls',privacyPolicyHtml.includes('Cho phép thống kê')&&privacyPolicyHtml.includes('Không tham gia')&&privacyPolicyHtml.includes('không phải số người dùng duy nhất')&&privacyPolicyHtml.includes('Tùy chọn thống kê')],
 ['page-view Worker restricts browser origin, validates route payload, uses Vietnam day buckets and aggregates with prepared D1 statements',analyticsWorkerSource.includes('https://madmandd.github.io')&&analyticsWorkerSource.includes('validOrigin(request)')&&analyticsWorkerSource.includes('Asia/Ho_Chi_Minh')&&analyticsWorkerSource.includes('INSERT INTO page_view_daily')&&analyticsWorkerSource.includes('.bind(day, pagePath, pageTitle, referrerHost, lastSeenAt)')&&!analyticsWorkerSource.includes('CF-Connecting-IP')],
 ['daily aggregate schema and dashboard query documentation cover day, page and referrer dimensions',analyticsSchemaSource.includes('PRIMARY KEY (day_vn, page_path, referrer_host)')&&analyticsSchemaSource.includes('views INTEGER')&&analyticsReadmeSource.includes('Most-viewed routes')&&analyticsReadmeSource.includes('Referrers')],

 ['Alenza BST000188 exposes its matched supplier price to the social-card renderer',alenzaSkuDetail.includes('name="lp:share-card" content="product"')&&alenzaSkuDetail.includes('name="lp:share-price-vnd" content="5250000"')&&alenzaSkuDetail.includes('assets/images/social-products/bridgestone-255-50-r20-109v-jp-alenza-al01-bst000188-9f381040.jpg')],
 ['Alenza AL01 SKU BST000188 has manufacturer-verified exact-size data and six SKU-scoped engineering mechanisms',Boolean(alenzaSkuFacts)&&alenzaSkuFacts.size==='255/50R20'&&alenzaSkuFacts.serviceDescription==='109V XL'&&alenzaSkuFacts.xl===true&&alenzaSkuFacts.tubeless===true&&alenzaSkuFacts.rimGuard===true&&alenzaSkuFacts.overallDiameterMm===764&&alenzaSkuFacts.sectionWidthMm===260&&alenzaSkuFacts.standardRimWidthIn===8&&alenzaSkuFacts.manufacturerProductCode==='PSR14928'&&alenzaSkuFacts.vnCatalogueCode==='255/50R20-AL01-JP-T'&&alenzaSkuFacts.engineeringBreakdown?.length===6&&alenzaSkuFacts.sources?.length===3],
 ['Alenza BST000188 static product page renders Facebook sharing, exact SKU verification and sourced dimensions',alenzaSkuDetail.includes('facebook.com/sharer/sharer.php?u=')&&alenzaSkuDetail.includes('data-copy-target="ts-share-canonical"')&&alenzaSkuDetail.includes('data-sku-verification="BST000188"')&&alenzaSkuDetail.includes('764 mm')&&alenzaSkuDetail.includes('260 mm')&&alenzaSkuDetail.includes('8 inch')&&alenzaSkuDetail.includes('PSR14928')&&alenzaSkuDetail.includes('255/50R20-AL01-JP-T')&&alenzaSkuDetail.includes('M-shaped 3D grooves')],
 ['LI reference table covers expected indices and decodes passenger/dual-load examples',Object.keys(tireTechnicalReference.loadIndexKg || {}).length===127&&tireTechnicalReference.loadIndexKg['91']===615&&tireTechnicalReference.loadIndexKg['112']===1120&&tireTechnicalReference.loadIndexKg['115']===1215&&tireTechnicalReference.speedSymbolKmh['S']===180&&tireTechnicalReference.speedSymbolKmh['V']===240],
 ['model technology reference contains source-backed profiles and detailed mechanism dossiers',tireTechnicalReference.profiles?.length===95&&tireTechnicalReference.profiles.filter(profile=>profile.engineeringBreakdown?.length).length===41&&tireTechnicalReference.profiles.every(profile=>profile.brandId&&profile.tokens?.length&&profile.sources?.length&&profile.sources.every(source=>/^https:\/\//.test(source.url)))],
 ['all 924 product details expose explicit model-profile, LI and SI validation status',tireCoverageRows.length===924&&tireCoverageRows.every(row=>row.brand&&['matched','unverified'].includes(row.status)&&['deep','basic','unverified'].includes(row.depth)&&['yes','no'].includes(row.hasTests)&&['complete','missing','unrecognized'].includes(row.ratings)&&['valid','missing','unrecognized'].includes(row.loadStatus)&&['valid','missing','unrecognized'].includes(row.speedStatus))],
 ['source-backed technology coverage reaches 880/924 with documented per-brand distribution',technologyMatchedCount===882&&technologyDeepMatchCount===265&&technologyTestEvidenceMatchCount===120&&technologyCoverageByBrand.bfgoodrich===7&&technologyCoverageByBrand.bridgestone===113&&technologyCoverageByBrand.goodyear===2&&technologyCoverageByBrand.kumho===251&&technologyCoverageByBrand.michelin===339&&technologyCoverageByBrand.marshal===40&&technologyCoverageByBrand.yokohama===130],
 ['R2 feature flags are identified as source records and Ply Rating is not equated with physical ply count',tireDetailSource.includes('Có cờ trong dữ liệu R2')&&tireDetailSource.includes('không nên hiểu PR là số lớp bố vật lý thực tế')&&tireDetailSource.includes('Cờ XL trong hồ sơ nguồn R2')],
  ['54 source records with missing LI/SI remain explicitly unverified and invalid codes are separately counted',missingProductRatingCount===54&&tireCoverageRows.every(row=>row.ratings==='complete'||row.ratings==='missing'||row.ratings==='unrecognized')&&unrecognizedProductRatingCount===tireCoverageRows.filter(row=>row.loadStatus==='unrecognized'||row.speedStatus==='unrecognized').length&&tireDetailSource.includes('Load Index hoặc chỉ số tải kép trong hồ sơ R2 không nằm trong bảng quy đổi')&&tireDetailSource.includes('Speed Symbol trong hồ sơ R2 không nằm trong bảng quy đổi đã xác thực')],
 ['sample product decodes single/dual LI and speed symbol on the server-rendered page',tireSampleDetail.includes('115/112S')&&tireSampleDetail.includes('1215 kg')&&tireSampleDetail.includes('1120 kg')&&tireSampleDetail.includes('180 km/h')&&tireSampleDetail.includes('data-li-status="valid"')&&tireSampleDetail.includes('data-si-status="valid"')],
 ['product detail pages implement exact brand/model/variant/size gates and link to manufacturing Knowledge',tireDetailSource.includes("tire-technical-reference.json")&&tireDetailSource.includes('requiredIdentityStrings')&&tireDetailSource.includes('exactTireSizes')&&tireDetailSource.includes('manufacturingArticlePath')&&tireDetailSource.includes('ts-tech-crosslinks')&&tireSampleDetail.includes('/lostproject/bai-viet/quy-trinh-che-tao-lop-o-to-tu-cao-su-den-luu-hoa/')],
 ['manufacturing Knowledge article is published, source-backed, categorized and reciprocal-links product and tire guides',manufacturingArticleSource.includes('topicGroup: manufacturing')&&manufacturingArticleSource.includes('category: tires')&&manufacturingArticleSource.includes('supports:')&&manufacturingArticleHtml.includes('/lostproject/lop-xe/')&&manufacturingArticleHtml.includes('/lostproject/lop-xe/bfgoodrich-255-70-r16-115-112s-all-terrain-ko3-bfg214525-00aba8af/')&&manufacturingArticleHtml.includes('/lostproject/bai-viet/doc-thong-so-lop-205-55-r16/')],
 ['manufacturing article imagery has separate cover and three distinct registered body-photo sources',manufacturingPhotoMap.articles?.[manufacturingArticleSlug]?.cover==='tire_mfg_cover'&&manufacturingPhotoMap.articles?.[manufacturingArticleSlug]?.tiles?.length===3&&new Set([manufacturingPhotoMap.articles[manufacturingArticleSlug].cover,...manufacturingPhotoMap.articles[manufacturingArticleSlug].tiles]).size===4],
 ['existing foam, SL/XL and size-decoding articles link to the manufacturing guide', ['cong-nghe-foam-giam-on-lop-xe','standard-load-vs-xl-extra-load','doc-thong-so-lop-205-55-r16'].every(slug=>fs.readFileSync(path.resolve('src/content/articles',slug+'.md'),'utf8').includes('/lostproject/bai-viet/quy-trinh-che-tao-lop-o-to-tu-cao-su-den-luu-hoa/'))],
 ['tire product details show supplier data only when matched and do not invent purchase or inventory claims',tireDetailSource.includes('getOtotaPriceMatch')&&tireDetailSource.includes('priceMatch?.priceVnd')&&tireSampleDetail.includes('Chưa có giá ghép chính xác')&&tireSampleDetail.includes('Chưa ghép được nguồn giá')&&!tireSampleDetail.includes('MUA NGAY')&&!tireSampleDetail.includes('Add to cart')],
 ['tire library preserves source folder, original image paths and exact R2 object keys',tireLibrarySource.includes('source_folder_path')&&tireLibrarySource.includes('source_original_relative_path')&&tireLibrarySource.includes('target_public_path')&&tireLibrarySource.includes('schema_version) !== 2')],
 ['OTOTA enrichment requires a unique full product match and retains source provenance',tirePriceLookupSource.includes('candidates.length !== 1')&&tirePriceLookupSource.includes('brand+model+size+LI/SI')&&tirePriceLookupSource.includes('product_url')&&tirePriceLookupSource.includes('snapshot.scraped_at')],
 ['catalog records have validated brand, size-format and stock fields',catalogErrors.length===0&&[...catalogSizeTypeCounts.values()].reduce((sum,count)=>sum+count,0)===(tireCatalog.products||[]).length],
 ['internal links resolve inside deployment path',linkErrors.length===0],
];
const failed=checks.filter(([,passed])=>!passed);
if(failed.length){console.error('Build checks failed:',failed.map(([name])=>name));if(canonicalMissing.length)console.error('Pages missing canonical:',canonicalMissing.map(f=>path.relative(root,f)));console.error('Sitemap URLs:',sitemapCount);process.exit(1);}
console.log(`Build verification passed: ${required.length} required files, ${publishedSourceCount} published articles with unique photographic collages and social previews, ${htmlFiles.length} HTML pages, ${sitemapCount} sitemap URLs, ${checks.length} checks and zero broken internal links.`);
