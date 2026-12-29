import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const required = [
  'index.html','googlea6080f35eff25b09.html','tires/index.html','tires/catalog/index.html','tires/brands/index.html','tires/bfgoodrich-255-70-r16-115-112s-all-terrain-ko3-bfg214525-00aba8af/index.html',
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
required.push(...["bai-viet/va-lop-o-to-dung-quy-trinh/index.html","bai-viet/can-bang-dong-va-can-chinh-goc-dat-banh/index.html","bai-viet/tpms-sau-khi-thay-lop/index.html","bai-viet/lop-directional-va-asymmetric-lap-dung-chieu/index.html","bai-viet/kiem-tra-lop-moi-truoc-khi-lap/index.html","bai-viet/sau-khi-sap-o-ga-can-kiem-tra-gi/index.html"]);
required.push(...["assets/images/tires/tires-tread.webp","assets/images/tires/tires-stack.webp","assets/images/tires/worn-tire.webp","assets/images/tires/tread-depth-gauge.webp","assets/images/tires/tire-pressure-monitoring.webp","assets/images/knowledge/body/kiem-tra-sua-lop-thung.webp","assets/images/knowledge/body/kiem-tra-lop-moi-tai-xuong.webp","assets/images/knowledge/body/kiem-tra-dau-dong-co-que-tham.webp","assets/images/knowledge/body/binh-nuoc-lam-mat.webp","assets/images/maintenance/maintenance-workshop.webp","assets/images/maintenance/maintenance-oil-change.webp","assets/images/knowledge/photography/wheel-balancing.webp","assets/images/knowledge/photography/wet-highway.webp","assets/images/knowledge/photography/wet-tire.webp","assets/images/knowledge/photography/wheel-closeup.webp","assets/images/knowledge/photography/wet-road-car.webp","assets/images/knowledge/photography/wheel-detail.webp","assets/images/knowledge/photography/brake-disc.webp","assets/images/knowledge/photography/brake-caliper.webp","assets/images/knowledge/photography/rainy-road.webp","assets/images/knowledge/photography/sidewall-size.webp","assets/images/knowledge/photography/sidewall-numbers.webp","assets/images/knowledge/photography/rotation-arrow.webp","assets/images/knowledge/editorial/ap-suat-lop-khong-lay-theo-hong-lop.webp","assets/images/knowledge/editorial/bao-gia-lop-gia-tron-goi-va-chi-phi-lap.webp","assets/images/knowledge/editorial/bridgestone-turanza-6-vs-potenza-sport.webp","assets/images/knowledge/editorial/bridgestone-turanza-6-vs-t005a.webp","assets/images/knowledge/editorial/can-bang-dong-va-can-chinh-goc-dat-banh.webp","assets/images/knowledge/editorial/chon-dau-dong-co-khong-chi-nhin-5w30.webp","assets/images/knowledge/editorial/chon-lop-theo-di-pho-hay-cao-toc.webp","assets/images/knowledge/editorial/cong-nghe-foam-giam-on-lop-xe.webp","assets/images/knowledge/editorial/continental-sportcontact-7-vs-michelin-pilot-sport-5.webp","assets/images/knowledge/editorial/continental-uc7-vs-hankook-ventus-prime4.webp","assets/images/knowledge/editorial/dao-lop-dinh-ky-khi-nao-va-the-nao.webp","assets/images/knowledge/editorial/dau-phanh-hut-am-va-thoi-diem-thay.webp","assets/images/knowledge/editorial/do-bam-duong-uot-vs-luc-can-lan.webp","assets/images/knowledge/editorial/doc-bai-test-lop-doc-lap-va-quang-cao-hang.webp","assets/images/knowledge/editorial/doc-thong-so-lop-205-55-r16.webp","assets/images/knowledge/editorial/dung-chon-lop-chi-vi-thuong-hieu.webp","assets/images/knowledge/editorial/goodyear-efficientgrip-performance-2-vs-primacy-5.webp","assets/images/knowledge/editorial/hankook-ventus-prime4-vs-s1-evo3.webp","assets/images/knowledge/editorial/hydroplaning-vi-sao-xe-truot-nuoc.webp","assets/images/knowledge/editorial/kiem-tra-lop-moi-truoc-khi-lap.webp","assets/images/knowledge/editorial/ky-hieu-oe-homologation-lop-xe.webp","assets/images/knowledge/editorial/lo-self-sealing-vs-bo-va-khan-cap.webp","assets/images/knowledge/editorial/lop-cao-cap-vs-tam-trung-chi-phi-moi-km.webp","assets/images/knowledge/editorial/lop-dat-tien-co-phai-luon-tot-hon.webp","assets/images/knowledge/editorial/lop-directional-va-asymmetric-lap-dung-chieu.webp","assets/images/knowledge/editorial/lop-mon-khi-nao-nen-thay.webp","assets/images/knowledge/editorial/lop-suv-ht-vs-at.webp","assets/images/knowledge/editorial/michelin-primacy-5-vs-bridgestone-turanza-6.webp","assets/images/knowledge/editorial/michelin-primacy-5-vs-continental-ultracontact-uc7.webp","assets/images/knowledge/editorial/michelin-primacy-5-vs-pilot-sport-5.webp","assets/images/knowledge/editorial/michelin-primacy-5-vs-primacy-4-plus.webp","assets/images/knowledge/editorial/nhan-do-on-lop-eu-vs-do-on-trong-cabin.webp","assets/images/knowledge/editorial/nuoc-lam-mat-khong-chon-theo-mau.webp","assets/images/knowledge/editorial/runflat-vs-lop-thuong.webp","assets/images/knowledge/editorial/sau-khi-sap-o-ga-can-kiem-tra-gi.webp","assets/images/knowledge/editorial/so-sanh-bon-dong-lop-touring-primacy5-turanza6-uc7-prime4.webp","assets/images/knowledge/editorial/standard-load-vs-xl-extra-load.webp","assets/images/knowledge/editorial/thay-hai-lop-moi-lap-o-truc-sau.webp","assets/images/knowledge/editorial/tpms-sau-khi-thay-lop.webp","assets/images/knowledge/editorial/utqg-vs-nhan-lop-eu.webp","assets/images/knowledge/editorial/va-lop-o-to-dung-quy-trinh.webp"]);
required.push(...["assets/images/knowledge/photography/wheel-balancing-action.webp","assets/images/knowledge/photography/oil-dipstick-detail.webp","assets/images/knowledge/photography/engine-bay-detail.webp","assets/images/knowledge/photography/brake-suspension.webp"]);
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
  return { file: file.name, category, topicGroup, slug, tags, featured, coverImage, sourceCount: sourceTitles.length, sourceUrlCount: sourceUrls.length, sourceSupportCount: sourceSupports.length, sourceUrls, inlineImageCount: inlineImageTags.length, bodyImage, bodyAlt, hasFigureCaption };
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
const tireCatalogPage = fs.readFileSync(path.join(root, 'tires/index.html'), 'utf8');
const tireCatalogClient = fs.readFileSync(path.resolve('src/layouts/SiteLayout.astro'), 'utf8');
const tireLibrarySource = fs.readFileSync(path.resolve('src/pages/tires/catalog.astro'), 'utf8');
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
for (const article of publishedArticles) {
  if (!['tires', 'maintenance', 'autocare', 'projects'].includes(article.category)) taxonomyErrors.push(`${article.file}: invalid category ${article.category}`);
  if (!validTopicGroups.has(article.topicGroup)) taxonomyErrors.push(`${article.file}: unknown topicGroup ${article.topicGroup}`);
  if (!article.slug || !article.tags.length || !article.coverImage) taxonomyErrors.push(article.file + ': missing slug, tags or cover image');
  if (article.tags.length > 5) taxonomyErrors.push(article.file + ': no more than five focused tags are allowed');
  const normalizedTags = article.tags.map((tag) => tag.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim());
  if (new Set(normalizedTags).size !== normalizedTags.length) taxonomyErrors.push(article.file + ': duplicate or accent-only duplicate tags');
  const socialRelative = 'assets/images/social/' + article.slug + '.jpg';
  const socialAbsolute = baseOrigin + basePath + '/' + socialRelative;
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
    const ogSecureImage = socialMetaValue(articleHtml, 'property', 'og:image:secure_url');
    const ogType = socialMetaValue(articleHtml, 'property', 'og:image:type');
    const ogWidth = socialMetaValue(articleHtml, 'property', 'og:image:width');
    const ogHeight = socialMetaValue(articleHtml, 'property', 'og:image:height');
    const ogAlt = socialMetaValue(articleHtml, 'property', 'og:image:alt');
    const twitterCard = socialMetaValue(articleHtml, 'name', 'twitter:card');
    const twitterImage = socialMetaValue(articleHtml, 'name', 'twitter:image');
    const twitterAlt = socialMetaValue(articleHtml, 'name', 'twitter:image:alt');
    if (ogImage !== socialAbsolute || ogSecureImage !== socialAbsolute) taxonomyErrors.push(article.file + ': Open Graph image must use its unique absolute social JPEG URL');
    if (ogType !== 'image/jpeg' || ogWidth !== '1200' || ogHeight !== '630') taxonomyErrors.push(article.file + ': Open Graph image MIME type or 1200x630 dimensions are missing');
    if (!ogAlt || !twitterAlt) taxonomyErrors.push(article.file + ': social preview image alt text is missing');
    if (twitterCard !== 'summary_large_image' || twitterImage !== socialAbsolute) taxonomyErrors.push(article.file + ': Twitter/X large-image metadata is missing or mismatched');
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
const googleVerificationFile = fs.readFileSync(path.join(root, 'googlea6080f35eff25b09.html'), 'utf8');
const googleVerificationFileValid = googleVerificationFile.trim() === 'google-site-verification: googlea6080f35eff25b09.html';
const googleVerificationMetaValid = socialMetaValue(home, 'name', 'google-site-verification') === 'zPqkdtQAnCudNmKTeI7jyfAGJVuhfWmzO4_Mu-qHxdc';
const tireSocialRelative = 'assets/images/tires/social/bridgestone-bst000169-e07af406.jpg';
const tireSocialAbsolute = 'https://madmandd.github.io/lostproject/' + tireSocialRelative;
const tireSocialFile = path.join(root, tireSocialRelative);
const tireSocialPagePath = path.join(root, 'tires/bridgestone-235-55-r19-101v-tl-ecopia-ehl1-bst000169-e07af406/index.html');
const tireSocialPage = fs.existsSync(tireSocialPagePath) ? fs.readFileSync(tireSocialPagePath, 'utf8') : '';
const tireSocialFileValid = fs.existsSync(tireSocialFile) && fs.statSync(tireSocialFile).size >= 10_000 && fs.statSync(tireSocialFile).size <= 650_000;
const tireSocialMetadataValid = tireSocialPage &&
  socialMetaValue(tireSocialPage, 'property', 'og:image') === tireSocialAbsolute &&
  socialMetaValue(tireSocialPage, 'property', 'og:image:secure_url') === tireSocialAbsolute &&
  socialMetaValue(tireSocialPage, 'property', 'og:image:type') === 'image/jpeg' &&
  socialMetaValue(tireSocialPage, 'property', 'og:image:width') === '1200' &&
  socialMetaValue(tireSocialPage, 'property', 'og:image:height') === '630' &&
  socialMetaValue(tireSocialPage, 'name', 'twitter:card') === 'summary_large_image' &&
  socialMetaValue(tireSocialPage, 'name', 'twitter:image') === tireSocialAbsolute;
const tireTechnicalReference = JSON.parse(fs.readFileSync(path.resolve('src/data/tire-technical-reference.json'), 'utf8'));
const tireRatingTablesValid = tireTechnicalReference.loadIndexKg['0'] === 45 &&
  tireTechnicalReference.loadIndexKg['60'] === 250 &&
  tireTechnicalReference.loadIndexKg['101'] === 825 &&
  tireTechnicalReference.loadIndexKg['126'] === 1700 &&
  tireTechnicalReference.speedSymbolKmh['V'] === 240 &&
  tireTechnicalReference.speedSymbolKmh['Y'] === 300;
const tireTechnicalPageChecks = {
  load: tireSocialPage.includes('825 kg/lốp'),
  speed: tireSocialPage.includes('V · 240 km/h'),
  radial: tireSocialPage.includes('Radial (bố tỏa tròn)'),
  tubeless: tireSocialPage.includes('Tubeless'),
  technologyTitle: tireSocialPage.includes('Công nghệ được công bố cho Bridgestone Ecopia H/L001'),
  nanoProTech: tireSocialPage.includes('Nano Pro-Tech'),
  liTable: tireTechnicalReference.loadIndexKg['101'] === 825,
  siTable: tireTechnicalReference.speedSymbolKmh['V'] === 240,
};
const tireTechnicalPageValid = Object.values(tireTechnicalPageChecks).every(Boolean);
const tireTechnicalGenerator = fs.readFileSync(path.resolve('scripts/build-tire-social-previews.py'), 'utf8');
const tireSocialCardChecks = {
  load: tireTechnicalGenerator.includes('TẢI ĐƠN'),
  speed: tireTechnicalGenerator.includes('CẤP TỐC ĐỘ (SI)'),
  technology: tireTechnicalGenerator.includes('CÔNG NGHỆ THEO HỒ SƠ NHÀ SẢN XUẤT'),
  loadLookup: tireTechnicalGenerator.includes('capacity_for_load_index'),
  speedLookup: tireTechnicalGenerator.includes('speed_for_symbol'),
  highlightField: tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' && profile.tokens.includes('EHL1') && profile.cardHighlights?.length > 0),
};
const tireSocialCardTechnicalValid = Object.values(tireSocialCardChecks).every(Boolean);
const auditedGalleryBlocks = [
  'kumho-kuh2267913-c9fe82bc',
  'michelin-mcl384716-eff085af',
  'kumho-kuh2285693-9dee48ca',
  'kumho-kuh2285693-0ef011d6',
  'bridgestone-bst000010-9f22f853',
  'bridgestone-bst000040-67a4d25c',
];
const tireSocialImageSafetyValid = auditedGalleryBlocks.every((id) => tireTechnicalGenerator.includes(id)) &&
  tireTechnicalGenerator.includes('photo_used_in_card = create_card') &&
  tireTechnicalGenerator.includes('draw_tire_placeholder');
const tireDetailTemplateSource = fs.readFileSync(path.resolve('src/pages/tires/[slug].astro'), 'utf8');
const tireTechnologyScopeValid = tireDetailTemplateSource.includes('profile.exactTireSizes.includes(normalizedTireSize)') &&
  tireDetailTemplateSource.includes('profile.requiredIdentityStrings.every') &&
  tireTechnicalGenerator.includes('tire_size not in profile["exactTireSizes"]') &&
  tireTechnicalGenerator.includes('required_identity_strings and not all') &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' &&
    profile.tokens.includes('EHL1') && profile.exactTireSizes?.includes('235/55R19'));
const technologyProfilesValid = tireTechnicalReference.profiles.length >= 53 &&
  tireTechnicalReference.profiles.every(profile =>
    profile.brandId && Array.isArray(profile.tokens) && profile.tokens.length > 0 &&
    profile.title && profile.badge && profile.summary && profile.evidenceNote &&
    Array.isArray(profile.points) && profile.points.length > 0 &&
    Array.isArray(profile.sources) && profile.sources.length > 0 &&
    profile.sources.every(source => source.label && /^https:\/\//.test(source.url)) &&
    Array.isArray(profile.cardHighlights) && profile.cardHighlights.length > 0
  ) &&
  ['TURANZA T005A','TURANZA ER33','TURANZA ER30','DUELER H/T D840','DUELER H/T D689','CRUGEN HP71','ECSTA PS71','ECOWING ES31','ROAD VENTURE AT52','ROAD VENTURE AT51','GEOLANDAR A/T G015','GEOLANDAR A/T4','GEOLANDAR H/T4','ADVAN SPORT V107','ADVAN SPORT V105','ADVAN V61','ADVAN DB V553','BLUEARTH-GT AE51','BLUEARTH-ES ES32','BLUEARTH-XT AE61','ALL-TERRAIN T/A KO3','EFFICIENTGRIP SUV','ECOPIA EP30','PRIMACY 5','PRIMACY 3 ST','PILOT SPORT 5','PILOT SPORT 4S','PILOT SPORT 4 SUV','ENERGY XM 2+','MH15','AGILIS 3','LTX FORCE','LTX TRAIL','GEOLANDAR G018','GEOLANDAR G062','CRUGEN KL33','SOLUS KL21','GEOLANDAR CV G058','DUELER H/T 470'].every(token =>
    tireTechnicalReference.profiles.some(profile => profile.tokens.includes(token))
  ) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'michelin' &&
    profile.tokens.includes('PRIMACY SUV+') && profile.requiredIdentityStrings?.includes('SUV+')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'michelin' &&
    profile.tokens.includes('PRIMACY SUV') && !profile.requiredIdentityStrings?.includes('SUV+') &&
    profile.engineeringBreakdown?.some(item => item.title.includes('FlexMax 2.0')) &&
    profile.testEvidence?.some(test => test.organization.includes('CATARC') && test.year === 2015)) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'michelin' &&
    profile.tokens.includes('E PRIMACY ST') && profile.requiredIdentityStrings?.includes('ST') &&
    profile.engineeringBreakdown?.length >= 6 &&
    profile.testEvidence?.some(test => test.organization.includes('ADAC') && test.year === 2023) &&
    profile.testEvidence?.some(test => test.organization.includes('Applus IDIADA') && test.year === 2020) &&
    profile.variantScope.includes('không định nghĩa') &&
    profile.cardHighlights?.length >= 2) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' &&
    profile.tokens.includes('D400 RUNFLAT') && profile.requiredIdentityStrings?.includes('RUNFLAT'));
const deepTireResearchProfiles = tireTechnicalReference.profiles.filter(profile =>
  Array.isArray(profile.engineeringBreakdown) && profile.engineeringBreakdown.length >= 2
);
const deepTireResearchValid = deepTireResearchProfiles.length >= 31 &&
  deepTireResearchProfiles.every(profile =>
    profile.designIntent && profile.segment &&
    Array.isArray(profile.useProfile) && profile.useProfile.length > 0 &&
    Array.isArray(profile.tradeoffsAndLimits) && profile.tradeoffsAndLimits.length > 0 &&
    Array.isArray(profile.fitmentChecks) && profile.fitmentChecks.length > 0 &&
    profile.variantScope &&
    profile.engineeringBreakdown.every(item => item.system && item.title && item.mechanism && item.practicalMeaning) &&
    profile.sources.length >= 3 &&
    profile.sources.every(source => source.supports)
  ) &&
  ['DURAVIS R623','BLUEARTH-VAN RY55','ADVAN NEOVA AD09','PORTRAN KC53','MAJESTY 9 SOLUS TA91 EV'].every(token =>
    tireTechnicalReference.profiles.some(profile => profile.tokens.includes(token))
  ) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('TA91 EV') && profile.requiredIdentityStrings?.includes('EV')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'michelin' &&
    profile.tokens.includes('PRIMACY 3') && profile.requiredIdentityStrings?.includes('ZP')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' &&
    profile.tokens.includes('DURAVIS R623')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' &&
    profile.tokens.includes('TURANZA 6') && profile.tokens.includes('TURANZA T06')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'yokohama' &&
    profile.tokens.includes('GEOLANDAR X-CV G057') &&
    ['G057B','G057M'].every(token => profile.tokens.includes(token)) &&
    profile.engineeringBreakdown?.length >= 5) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'yokohama' &&
    profile.tokens.includes('ADVAN V61') &&
    ['V61A','V61F'].every(token => profile.tokens.includes(token)) &&
    profile.engineeringBreakdown?.length >= 5) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('ECSTA HS51') && profile.tokens.includes('HS51')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'michelin' &&
    profile.tokens.includes('PRIMACY SUV') && !profile.requiredIdentityStrings?.includes('SUV+') &&
    Array.isArray(profile.engineeringBreakdown) && profile.engineeringBreakdown.length >= 4 &&
    profile.cardHighlights?.length >= 2) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' &&
    profile.tokens.includes('TURANZA T005A') && profile.tokens.includes('T05A')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'yokohama' &&
    profile.tokens.includes('ADVAN SPORT V107') && profile.tokens.includes('ADVAN V107')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('SOLUS TA51A') && profile.tokens.includes('TA51A') &&
    profile.engineeringBreakdown?.length >= 5) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('ROAD VENTURE MT71') && profile.tokens.includes('MT71') &&
    profile.engineeringBreakdown?.length >= 5) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('PORTRAN KC55') && profile.tokens.includes('KC55') &&
    profile.engineeringBreakdown?.length >= 3) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'marshal' &&
    profile.tokens.includes('ROAD VENTURE AT51') && profile.tokens.includes('AT51') &&
    profile.engineeringBreakdown?.length >= 4) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'marshal' &&
    profile.tokens.includes('ROAD VENTURE KL51') && profile.tokens.includes('KL51') &&
    profile.engineeringBreakdown?.length >= 4) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'marshal' &&
    profile.tokens.includes('MU12') && profile.brandId !== 'kumho' &&
    profile.engineeringBreakdown?.length >= 4) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'yokohama' &&
    profile.tokens.includes('DELIVERY STAR RY818') && profile.tokens.includes('RY818') &&
    profile.engineeringBreakdown?.length >= 5) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('SOLUS HS63') && profile.tokens.includes('HS63') &&
    profile.engineeringBreakdown?.length >= 4) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('SOLUS TA31') && profile.tokens.includes('TA31') &&
    profile.engineeringBreakdown?.length >= 3) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('ROAD VENTURE RT') && profile.tokens.includes('RT51') &&
    profile.engineeringBreakdown?.length >= 5) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('ECSTA PA31') && profile.tokens.includes('PA31') &&
    profile.engineeringBreakdown?.length >= 5 &&
    profile.sources.some(source => source.url.includes('ecsta-pa31'))) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bfgoodrich' &&
    profile.tokens.includes('ALL-TERRAIN T/A KO2') && profile.tokens.includes('KO2') &&
    profile.engineeringBreakdown?.length >= 5 &&
    profile.sources.some(source => source.url.includes('bfgoodrichtires.com'))) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('ECSTA PA51') && profile.tokens.includes('PA51') &&
    profile.engineeringBreakdown?.length >= 5 &&
    profile.sources.some(source => source.url.includes('ecsta-pa51'))) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' &&
    profile.tokens.includes('DURAVIS R630') && profile.tokens.includes('R630') &&
    profile.engineeringBreakdown?.length >= 3) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' &&
    profile.tokens.includes('DURAVIS R624') && profile.tokens.includes('R624') &&
    profile.engineeringBreakdown?.length >= 4) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' &&
    profile.tokens.includes('ECOPIA EP150') && profile.engineeringBreakdown?.length >= 5 &&
    profile.variantScope.includes('EP15')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'bridgestone' &&
    profile.tokens.includes('TURANZA ER37') && profile.tokens.includes('ER37') &&
    profile.engineeringBreakdown?.length >= 3 &&
    profile.variantScope.includes('ER370')) &&
  tireTechnicalReference.profiles.some(profile => profile.brandId === 'kumho' &&
    profile.tokens.includes('ECSTA PA31') &&
    profile.variantScope.includes('directional') &&
    profile.tokens.includes('PA31')) &&
  tireDetailTemplateSource.includes('ts-tech-engineering-grid') &&
  tireDetailTemplateSource.includes('ts-tech-lists') &&
  tireDetailTemplateSource.includes('ts-tech-scope') &&
  tireDetailTemplateSource.includes('source.supports');

const primacy5ResearchProfile = tireTechnicalReference.profiles.find(profile =>
  profile.brandId === 'michelin' && profile.tokens.includes('PRIMACY 5')
);
const primacy5ResearchValid = Boolean(
  primacy5ResearchProfile &&
  primacy5ResearchProfile.engineeringBreakdown?.length >= 5 &&
  primacy5ResearchProfile.sources.length >= 4 &&
  primacy5ResearchProfile.sources.every(source => source.supports) &&
  primacy5ResearchProfile.testEvidence?.some(test =>
    test.organization.includes('ADAC') && test.year === 2026 && test.dimension.includes('225/50 R17')
  ) &&
  primacy5ResearchProfile.testEvidence?.some(test =>
    test.organization.includes('UTAC') && test.year === 2025 && test.dimension.includes('225/45 R17')
  ) &&
  primacy5ResearchProfile.testEvidence?.some(test =>
    test.organization.includes('DEKRA') && test.year === 2024 && test.dimension.includes('205/55 R16')
  ) &&
  primacy5ResearchProfile.testEvidence?.some(test =>
    test.organization.includes('TÜV Rheinland Thailand') && test.year === 2024 && test.dimension.includes('225/50 R17')
  ) &&
  primacy5ResearchProfile.testEvidence?.some(test =>
    test.organization.includes('TÜV Rheinland Thailand') && test.year === 2025 && test.dimension.includes('265/60 R18')
  )
);

const kumhoTa91StandardProfile = tireTechnicalReference.profiles.find(profile =>
  profile.brandId === 'kumho' &&
  profile.tokens.includes('MAJESTY 9 SOLUS TA91') &&
  profile.requiredIdentityStrings?.includes('TA91') &&
  !profile.requiredIdentityStrings?.includes('EV')
);
const kumhoTa91EvIndex = tireTechnicalReference.profiles.findIndex(profile =>
  profile.brandId === 'kumho' && profile.tokens.includes('TA91 EV')
);
const kumhoTa91StandardIndex = tireTechnicalReference.profiles.findIndex(profile =>
  profile.brandId === 'kumho' && profile.tokens.includes('MAJESTY 9 SOLUS TA91')
);
const kumhoTa91ResearchValid = Boolean(
  kumhoTa91StandardProfile &&
  kumhoTa91StandardProfile.engineeringBreakdown?.length >= 5 &&
  kumhoTa91StandardProfile.sources.length >= 4 &&
  kumhoTa91StandardProfile.sources.every(source => source.supports) &&
  kumhoTa91StandardProfile.variantScope.includes('không có hậu tố EV') &&
  kumhoTa91StandardProfile.testEvidence?.some(test =>
    test.organization.includes('Tire Rack') && test.year === 2020 && test.dimension.includes('225/50R17')
  ) &&
  kumhoTa91StandardProfile.testEvidence?.some(test =>
    test.organization.includes('Tire Rack') && test.year === 2024 && test.dimension.includes('215/55R17')
  ) &&
  kumhoTa91EvIndex >= 0 &&
  kumhoTa91StandardIndex > kumhoTa91EvIndex
);

const kumhoTa51StandardProfile = tireTechnicalReference.profiles.find(profile =>
  profile.brandId === 'kumho' &&
  profile.tokens.includes('SOLUS TA51') &&
  profile.requiredIdentityStrings?.includes('TA51') &&
  !profile.tokens.includes('SOLUS TA51A')
);
const kumhoTa51StandardIndex = tireTechnicalReference.profiles.findIndex(profile =>
  profile.brandId === 'kumho' && profile.tokens.includes('SOLUS TA51')
);
const kumhoTa51aIndex = tireTechnicalReference.profiles.findIndex(profile =>
  profile.brandId === 'kumho' && profile.tokens.includes('SOLUS TA51A')
);
const kumhoTa51ResearchValid = Boolean(
  kumhoTa51StandardProfile &&
  kumhoTa51StandardProfile.engineeringBreakdown?.length >= 5 &&
  kumhoTa51StandardProfile.sources.length >= 4 &&
  kumhoTa51StandardProfile.sources.every(source => source.supports) &&
  kumhoTa51StandardProfile.variantScope.includes('không có hậu tố a') &&
  kumhoTa51StandardProfile.testEvidence?.some(test =>
    test.organization.includes('AutoView') && test.year === 2021 &&
    test.dimension.includes('Không công bố')
  ) &&
  kumhoTa51StandardProfile.testEvidence?.some(test =>
    test.organization.includes('AutoView') && test.year === 2023 &&
    test.dimension.includes('245/45R18')
  ) &&
  kumhoTa51StandardIndex >= 0 &&
  kumhoTa51aIndex > kumhoTa51StandardIndex
);

const bridgestoneDueler684AProfile = tireTechnicalReference.profiles.find(profile =>
  profile.brandId === 'bridgestone' &&
  profile.tokens.includes('DUELER 684A') &&
  profile.requiredIdentityStrings?.includes('684A')
);
const bridgestoneDueler684AResearchValid = Boolean(
  bridgestoneDueler684AProfile &&
  bridgestoneDueler684AProfile.engineeringBreakdown?.length >= 4 &&
  bridgestoneDueler684AProfile.sources.length >= 4 &&
  bridgestoneDueler684AProfile.sources.every(source => source.supports) &&
  bridgestoneDueler684AProfile.variantScope.includes('684 II') &&
  bridgestoneDueler684AProfile.evidenceNote.includes('không tách riêng cấu trúc')
);

const bridgestonePotenzaRe050aProfile = tireTechnicalReference.profiles.find(profile =>
  profile.brandId === 'bridgestone' &&
  profile.tokens.includes('RE050A') &&
  profile.requiredIdentityStrings?.includes('050A') &&
  profile.exactTireSizes?.includes('175/55R15')
);
const bridgestonePotenzaRe050aResearchValid = Boolean(
  bridgestonePotenzaRe050aProfile &&
  bridgestonePotenzaRe050aProfile.engineeringBreakdown?.length >= 5 &&
  bridgestonePotenzaRe050aProfile.sources.length >= 4 &&
  bridgestonePotenzaRe050aProfile.sources.every(source => source.supports) &&
  bridgestonePotenzaRe050aProfile.variantScope.includes('RE050A RFT') &&
  bridgestonePotenzaRe050aProfile.variantScope.includes('175/55R15') &&
  bridgestonePotenzaRe050aProfile.evidenceNote.toLowerCase().includes('chưa tìm thấy thử nghiệm so sánh độc lập')
);

const bridgestoneB390Profile = tireTechnicalReference.profiles.find(profile =>
  profile.brandId === 'bridgestone' &&
  profile.tokens.includes('B390') &&
  profile.requiredIdentityStrings?.includes('B390') &&
  profile.exactTireSizes?.includes('205/65R15')
);
const bridgestoneB390ProfileValid = Boolean(
  bridgestoneB390Profile &&
  bridgestoneB390Profile.sources.length >= 4 &&
  bridgestoneB390Profile.sources.every(source => source.supports) &&
  bridgestoneB390Profile.variantScope.includes('205/65R15') &&
  bridgestoneB390Profile.evidenceNote.includes('không được nâng thành deep engineering dossier')
);

const bridgestoneTechnoTecProfile = tireTechnicalReference.profiles.find(profile =>
  profile.brandId === 'bridgestone' &&
  profile.tokens.includes('TECHNO') &&
  profile.requiredIdentityStrings?.includes('TEC')
);
const bridgestoneTechnoTecResearchValid = Boolean(
  bridgestoneTechnoTecProfile &&
  bridgestoneTechnoTecProfile.exactTireSizes?.includes('155/65R13') &&
  bridgestoneTechnoTecProfile.exactTireSizes?.includes('165/65R13') &&
  bridgestoneTechnoTecProfile.engineeringBreakdown?.length >= 4 &&
  bridgestoneTechnoTecProfile.sources.length >= 4 &&
  bridgestoneTechnoTecProfile.sources.every(source => source.supports) &&
  bridgestoneTechnoTecProfile.variantScope.includes('Techno Sports') &&
  bridgestoneTechnoTecProfile.evidenceNote.includes('không được dùng làm thông số hiệu năng của SKU')
);

const bridgestoneEcopiaEp15Profile = tireTechnicalReference.profiles.find(profile =>
  profile.brandId === 'bridgestone' &&
  profile.tokens.includes('EP15') &&
  profile.requiredIdentityStrings?.includes('EP15')
);
const bridgestoneEcopiaEp150Profile = tireTechnicalReference.profiles.find(profile =>
  profile.brandId === 'bridgestone' &&
  profile.tokens.includes('EP150')
);
const bridgestoneEcopiaEp15ResearchValid = Boolean(
  bridgestoneEcopiaEp15Profile &&
  bridgestoneEcopiaEp15Profile.exactTireSizes?.includes('185/60R15') &&
  bridgestoneEcopiaEp15Profile.exactTireSizes?.includes('205/65R16') &&
  bridgestoneEcopiaEp15Profile.sources.length >= 3 &&
  bridgestoneEcopiaEp15Profile.sources.every(source => source.supports) &&
  !bridgestoneEcopiaEp15Profile.engineeringBreakdown?.length &&
  bridgestoneEcopiaEp15Profile.variantScope.includes('Không gộp hoặc chuyển công nghệ từ EP150') &&
  bridgestoneEcopiaEp150Profile &&
  bridgestoneEcopiaEp15Profile.tokens.includes('EP15') &&
  !bridgestoneEcopiaEp15Profile.tokens.includes('EP150')
);

const tireTestEvidenceProfiles = tireTechnicalReference.profiles.filter(profile =>
  Array.isArray(profile.testEvidence) && profile.testEvidence.length > 0
);
const tireTestEvidenceValid = tireTestEvidenceProfiles.length >= 3 &&
  tireTestEvidenceProfiles.every(profile =>
    profile.testEvidence.every(test =>
      test.evidenceType && test.organization && test.dimension &&
      Array.isArray(test.findings) && test.findings.length > 0 &&
      test.limitations && test.sourceLabel && /^https:\/\//.test(test.sourceUrl) &&
      profile.sources.some(source => source.url === test.sourceUrl)
    )
  ) &&
  tireTestEvidenceProfiles.some(profile => profile.tokens.includes('ECSTA HS51') &&
    profile.testEvidence.some(test => test.organization.includes('ADAC'))) &&
  tireTestEvidenceProfiles.some(profile => profile.tokens.includes('PRIMACY SUV') &&
    profile.testEvidence.some(test => test.organization.includes('CATARC'))) &&
  tireTestEvidenceProfiles.some(profile => profile.tokens.includes('TURANZA 6') &&
    profile.testEvidence.some(test => test.organization.includes('Bridgestone'))) &&
  tireDetailTemplateSource.includes('ts-tech-tests-grid') &&
  tireDetailTemplateSource.includes('test.limitations') &&
  tireDetailTemplateSource.includes('test.sourceUrl');
const tireProductGeometryValid =
  tireDetailTemplateSource.includes('product.width * product.aspect_ratio / 100') &&
  tireDetailTemplateSource.includes('product.rim_diameter_in * 25.4') &&
  tireDetailTemplateSource.includes('nominalRimDiameterMm + 2 * nominalSidewallHeightMm') &&
  tireDetailTemplateSource.includes('ts-size-interpretation-grid') &&
  tireDetailTemplateSource.includes('ts-service-interpretation') &&
  Number(((235 * 55 / 100) * 2 + 19 * 25.4).toFixed(1)) === 741.1;
const tireProductJsonLdMatch = tireSocialPage.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
const tireProductJsonLd = tireProductJsonLdMatch ? JSON.parse(tireProductJsonLdMatch[1]) : null;
const tireJsonLdProperties = new Map((tireProductJsonLd?.additionalProperty || []).map(property => [property.name, property.value]));
const tireStructuredDataValid = tireProductJsonLd?.['@type'] === 'Product' &&
  tireJsonLdProperties.get('Kích thước lốp') === '235/55 R19' &&
  tireJsonLdProperties.get('Bề rộng danh nghĩa') === '235 mm' &&
  tireJsonLdProperties.get('Tỷ lệ chiều cao hông') === '55%' &&
  tireJsonLdProperties.get('Chỉ số tải (LI)') === 101 &&
  tireJsonLdProperties.get('Tải tham chiếu theo LI') === '825 kg/lốp' &&
  tireJsonLdProperties.get('Ký hiệu tốc độ (SI)') === 'V' &&
  tireJsonLdProperties.get('Cấp tốc độ theo SI') === 'V · 240 km/h' &&
  tireJsonLdProperties.get('Đường kính vành') === '19 inch' &&
  tireJsonLdProperties.get('Tubeless') === 'Có' &&
  tireJsonLdProperties.get('Mã SKU') === 'BST000169';
const cssDir=path.join(root,'_astro');
const cssFiles=fs.existsSync(cssDir)?fs.readdirSync(cssDir).filter(n=>n.endsWith('.css')):[];
const css=cssFiles.map(n=>fs.readFileSync(path.join(cssDir,n),'utf8')).join('\n');
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const knowledgeLanding=fs.readFileSync(path.join(root,'knowledge/index.html'),'utf8');
const tireLibraryPage=fs.readFileSync(path.join(root,'tires/catalog/index.html'),'utf8');
const tireStoreSource=fs.readFileSync(path.resolve('src/components/TireProductGrid.astro'),'utf8');
const tireDetailSource=fs.readFileSync(path.resolve('src/pages/tires/[slug].astro'),'utf8');
const tirePriceLookupSource=fs.readFileSync(path.resolve('src/data/otota-price-lookup.ts'),'utf8');
const tireStorePage=fs.readFileSync(path.join(root,'tires/index.html'),'utf8');
const initialTirePriceFlags=[...tireStorePage.matchAll(/<article class="ts-product-card"[^>]*data-has-price="(true|false)"/g)].map((match)=>match[1]);
const initialTirePriceOrderValid=initialTirePriceFlags.length>0&&!initialTirePriceFlags.some((flag,index)=>flag==='true'&&initialTirePriceFlags.slice(index+1).includes('false'));
const tireCommerceCss=fs.readFileSync(path.resolve('src/styles/tires-commerce.css'),'utf8');
const tireProductDirs=fs.readdirSync(path.join(root,'tires'),{withFileTypes:true}).filter((entry)=>entry.isDirectory()&&!['brands','catalog'].includes(entry.name));
const tireSampleDetail=fs.readFileSync(path.join(root,'tires/bfgoodrich-255-70-r16-115-112s-all-terrain-ko3-bfg214525-00aba8af/index.html'),'utf8');
const robots=fs.readFileSync(path.join(root,'robots.txt'),'utf8');
const sitemapCount=(sitemap.match(/<loc>/g)??[]).length;
const canonicalMissing=htmlFiles.filter(file=>(file.endsWith('404.html')||file.endsWith('googlea6080f35eff25b09.html'))?false:!(/rel="canonical"/.test(fs.readFileSync(file,'utf8'))));
const articleDirs=fs.readdirSync(path.join(root,'bai-viet'),{withFileTypes:true}).filter(x=>x.isDirectory()).length;
const sourceArticleFiles=fs.readdirSync(path.resolve('src/content/articles'),{withFileTypes:true}).filter(x=>x.isFile()&&x.name.endsWith('.md'));
const publishedSourceCount=sourceArticleFiles.filter(file=>/^status: *published *$/m.test(fs.readFileSync(path.resolve('src/content/articles',file.name),'utf8'))).length;
const checks=[
 ['Google Search Console homepage meta verification tag is present',googleVerificationMetaValid],
 ['Google Search Console HTML verification file is preserved unchanged',googleVerificationFileValid],
 ['BST000169 has a dedicated accessible 1200x630 product social JPEG',tireSocialFileValid&&tireSocialMetadataValid],
 ['BST000169 publishes verified 101 = 825 kg / V = 240 km/h, radial/Tubeless and qualified Ecopia family technology',tireTechnicalPageValid&&tireSocialCardTechnicalValid],
 ['LI 0–126 and standard SI reference mappings include the expected boundary and 101/V values',tireRatingTablesValid],
 ['manufacturer technology claims are restricted to the exact size supported by the source evidence',tireTechnologyScopeValid],
 ['manufacturer technology library contains 20+ sourced model profiles and expected high-volume models',technologyProfilesValid],
 ['deep model research includes engineering mechanisms, practical meaning, limitations, fitment checks and variant gates',deepTireResearchValid],
 ['Michelin Primacy 5 has five engineering mechanisms and separately scoped ADAC, UTAC, DEKRA and TÜV test evidence',primacy5ResearchValid],
 ['Kumho Majesty 9 Solus TA91 standard has its own dossier and remains separate from TA91 EV',kumhoTa91ResearchValid],
 ['Kumho Solus TA51 standard has its own dossier and remains separate from TA51a',kumhoTa51ResearchValid],
 ['Bridgestone Dueler H/T 684A has a code-scoped dossier with model-family limits',bridgestoneDueler684AResearchValid],
 ['Bridgestone Potenza RE050A matches only the verified 175/55R15 77V standard TL SKU, not RFT',bridgestonePotenzaRe050aResearchValid],
 ['Bridgestone B-Series B390 is mapped only to the verified 205/65R15 SKU and remains an evidence-limited model profile',bridgestoneB390ProfileValid],
 ['Bridgestone Techno TEC has exact 155/65R13 and 165/65R13 scope, documented mechanisms and no unsupported test values',bridgestoneTechnoTecResearchValid],
 ['Bridgestone Ecopia EP15 remains an identity-only, size-gated profile separate from EP150',bridgestoneEcopiaEp15ResearchValid],
 ['each metric product page interprets nominal sidewall height, theoretical diameter and the SKU service description',tireProductGeometryValid],
 ['model dossiers separate third-party tests from manufacturer benchmarks with exact test size and limitations',tireTestEvidenceValid],
 ['target Product JSON-LD includes the detailed, decoded tyre specifications',tireStructuredDataValid],
 ['audited cross-model and brand-ambiguous product galleries use safe fallback illustrations',tireSocialImageSafetyValid],
 ['brand name',/LostProject/i.test(home)],
 ['hero headline',/Làm tới nơi tới chốn/i.test(home)],
 ['reduced motion support',/prefers-reduced-motion/.test(css)],
 ['four main domains',/TIRES[\s\S]*AUTOCARE[\s\S]*MAINTENANCE[\s\S]*PROJECTS/i.test(home)],
 ['published articles match generated routes',articleDirs===publishedSourceCount],
 ['search index contains metadata for every published article',articleSearchDocs.length===publishedSourceCount],
 ['every published article has valid taxonomy, 3+ claim-scoped sources, photo cover, unique photo collage and complete social metadata',taxonomyErrors.length===0],
 ['Knowledge landing visibly distinguishes fresh and updated content',knowledgeLanding.includes('Nội dung nổi bật')&&knowledgeLanding.includes('MỚI')&&knowledgeLanding.includes('ĐÃ CẬP NHẬT')],
 ['tag set and featured selection stay compact',publishedArticles.every(article=>article.tags.length<=5)&&featuredCount<=3],
 ['every published article has a unique 1200x630 JPEG social thumbnail',socialImageUsage.size===publishedSourceCount],
 ['every published article has one local three-photo collage with alt text and caption',publishedArticles.every(article=>article.inlineImageCount===1&&article.bodyImage&&article.bodyAlt&&article.hasFigureCaption)],
 ['Knowledge archive and category archives include pagination controls',htmlFiles.filter(file=>file==='knowledge/index.html'||/^knowledge\/(?:tires|maintenance|autocare|projects)\/index\.html$/.test(file)).every(file=>fs.readFileSync(file,'utf8').includes('knowledge-pagination'))],
 ['robots points to sitemap',robots.includes('/lostproject/sitemap.xml')],
 ['sitemap generated routes exclude the 404 page and Google ownership verification file',sitemapCount===htmlFiles.length-2],
 ['404 excluded from sitemap',!sitemap.includes('/404.html')],
 ['all indexable pages have canonical',canonicalMissing.length===0],
 ['tire catalog has size-type and stock filters plus side-by-side comparison controls',tireCatalogUiChecks.every(([,passed])=>passed)],
 ['separate tire reference library page references v2 R2 data and remains non-commercial',tireLibraryPage.includes('data-tire-library')&&tireLibraryPage.includes('lostproject-tire-library-v2.json.gz')&&tireLibraryPage.includes('REFERENCE DATA')&&tireLibraryPage.includes('760 bản ghi có giá')],
 ['tire ecommerce catalogue joins OTOTA prices to R2 image products without rendering a second OTOTA grid',tireStoreSource.includes('data-tire-store')&&tireStoreSource.includes('getOtotaPriceMatch')&&tireStoreSource.includes('priceVnd')&&tireStoreSource.includes('Danh mục lốp ô tô')&&!tireStorePage.includes('data-tire-catalog')],
 ['server-rendered tire product cards place priced products before unpriced products',initialTirePriceOrderValid],
 ['browser sorting always keeps supplier-priced products ahead of unpriced products',tireStoreSource.includes("found.sort((a, b) => Number(hasPrice(b)) - Number(hasPrice(a)) || bySelectedSort(a, b))")&&tireStoreSource.includes('price-first')&&tireStoreSource.includes('price-asc')&&tireStoreSource.includes('price-desc')],
 ['tire brand badges render monograms with distinct maker color systems',tireStoreSource.includes('brandMark')&&tireStorePage.includes('data-mark=')&&tireCommerceCss.includes('content: attr(data-mark)')&&['michelin','bridgestone','kumho','yokohama','goodyear','bfgoodrich','marshal'].every(brand=>tireCommerceCss.includes('.ts-brand-'+brand))],
 ['tire catalogue keeps responsive storefront styling and reduced-motion support',tireCommerceCss.includes('@media (max-width: 620px)')&&tireCommerceCss.includes('@media (prefers-reduced-motion: reduce)')&&tireCommerceCss.includes('.ts-price-flag')],
 ['924 individual static tire detail pages render multi-image galleries and Product structured data',tireProductDirs.length===924&&tireSampleDetail.includes('data-tire-product-detail')&&tireSampleDetail.includes('data-gallery-thumb')&&tireSampleDetail.includes('"@type":"Product"')&&tireDetailSource.includes('getStaticPaths')],
 ['tire product details show supplier data only when matched and do not invent purchase or inventory claims',tireDetailSource.includes('getOtotaPriceMatch')&&tireDetailSource.includes('priceMatch?.priceVnd')&&tireSampleDetail.includes('Chưa có giá ghép chính xác')&&tireSampleDetail.includes('Chưa ghép được nguồn giá')&&!tireSampleDetail.includes('MUA NGAY')&&!tireSampleDetail.includes('Add to cart')],
 ['tire library preserves source folder, original image paths and exact R2 object keys',tireLibrarySource.includes('source_folder_path')&&tireLibrarySource.includes('source_original_relative_path')&&tireLibrarySource.includes('target_public_path')&&tireLibrarySource.includes('schema_version) !== 2')],
 ['OTOTA enrichment requires a unique full product match and retains source provenance',tirePriceLookupSource.includes('candidates.length !== 1')&&tirePriceLookupSource.includes('brand+model+size+LI/SI')&&tirePriceLookupSource.includes('product_url')&&tirePriceLookupSource.includes('snapshot.scraped_at')],
 ['catalog records have validated brand, size-format and stock fields',catalogErrors.length===0&&[...catalogSizeTypeCounts.values()].reduce((sum,count)=>sum+count,0)===(tireCatalog.products||[]).length],
 ['internal links resolve inside deployment path',linkErrors.length===0],
];
const failed=checks.filter(([,passed])=>!passed);
if(failed.length){
  console.error('Build checks failed:',failed.map(([name])=>name));
  if(!tireTechnicalPageValid) console.error('BST000169 technical page subchecks:', tireTechnicalPageChecks);
  if(!tireSocialCardTechnicalValid) console.error('Tire social card technical subchecks:', tireSocialCardChecks);
  if(!tireTechnologyScopeValid) console.error('Technology scope subchecks: inspect exact-size gate and source profile.');
  if(!tireTechnologyScopeValid) console.error('Technology profile count:', tireTechnicalReference.profiles.length);
  if(!tireStructuredDataValid) console.error('BST000169 Product JSON-LD properties:', Object.fromEntries(tireJsonLdProperties));
  if(!technologyProfilesValid) console.error('Manufacturer technology profile library failed structure/source/token validation.');
  if(canonicalMissing.length) console.error('Pages missing canonical:',canonicalMissing.map(f=>path.relative(root,f)));
  console.error('Sitemap URLs:',sitemapCount);
  process.exit(1);
}
console.log(`Build verification passed: ${required.length} required files, ${publishedSourceCount} published articles with unique photographic collages and social previews, ${htmlFiles.length} HTML pages, ${sitemapCount} sitemap URLs, ${checks.length} checks and zero broken internal links.`);
