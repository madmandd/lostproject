import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { TireProduct } from './tire-library';

type OtotaListing = {
  product_name: string;
  brand: string;
  load_index?: string | number | null;
  speed_symbol?: string | null;
  size_label?: string | null;
  display_price_vnd?: number | null;
  regular_price_vnd?: number | null;
  sale_price_vnd?: number | null;
  price_text?: string | null;
  stock_status?: string | null;
  product_url?: string | null;
};

type OtotaSnapshot = {
  source: string;
  scraped_at: string;
  record_count: number;
  products: OtotaListing[];
};

export type OtotaPriceMatch = {
  status: 'matched';
  productName: string;
  productUrl: string;
  priceVnd: number | null;
  priceText: string | null;
  stockStatus: string | null;
  snapshotAt: string;
  matchMethod: 'brand+model+size+LI/SI';
};

const snapshotCandidates = [
  resolve(process.cwd(), 'public/assets/data/otota-tires.json'),
  resolve(process.cwd(), 'lostproject-site/public/assets/data/otota-tires.json'),
];
const snapshotPath = snapshotCandidates.find((candidate) => existsSync(candidate));
if (!snapshotPath) {
  throw new Error('OTOTA price snapshot was not found under the current Astro project or repository root.');
}
const snapshot = JSON.parse(readFileSync(snapshotPath, 'utf8')) as OtotaSnapshot;
if (!Array.isArray(snapshot.products) || snapshot.products.length !== Number(snapshot.record_count)) {
  throw new Error('OTOTA price snapshot is incomplete or does not match its record count.');
}

const normalizeText = (value: unknown) => String(value ?? '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim()
  .replace(/\s+/g, ' ');

const normalizeLoadIndex = (value: unknown) =>
  String(value ?? '').replace(/\s+/g, '').replace(/\.0$/, '');

const normalizeSpeedSymbol = (value: unknown) => normalizeText(value).replace(/\s/g, '');

function extractSize(value: unknown): string {
  const text = String(value ?? '').toLowerCase();
  const match = text.match(/\b(lt|p)?\s*(\d{3})\s*(?:\/|-|\s)\s*(\d{2,3})\s*(zr|r)\s*(\d{2})\b/i);
  if (!match) return '';
  return (match[1] || '') + match[2] + '/' + match[3] + match[4].toUpperCase() + match[5];
}

function sizeSignature(product: Partial<TireProduct>): string {
  return extractSize(product.name) ||
    extractSize(product.tire_size_raw) ||
    extractSize(product.tire_size) ||
    (product.width && product.aspect_ratio && product.rim_diameter_in
      ? String(product.width) + '/' + String(product.aspect_ratio) + (product.construction || 'R') + String(product.rim_diameter_in)
      : '');
}

function modelSignature(name: unknown, brand: unknown, skuValues: unknown[] = []): string {
  let value = normalizeText(name)
    .replace(/\b(?:lt|p)?\s*\d{3}\s*(?:\/|-|\s)\s*\d{2,3}\s*(?:zr|r)\s*\d{2}\b/g, ' ')
    .replace(/\b\d{2,3}(?:\/\d{2,3})?[a-z]\b/g, ' ')
    .replace(/\b[a-z]{2,5}\d{5,}\b/g, ' ')
    .replace(/\b(?:lop|tire|tyre|vn|jp|tl|tubeless|xl|extra load)\b/g, ' ')
    .replace(/\b\d{1,2}\s*pr\b/g, ' ');

  const excludedTokens = new Set([
    ...normalizeText(brand).split(' '),
    ...skuValues.flatMap((sku) => normalizeText(sku).split(' ')),
  ].filter(Boolean));

  return value.split(' ')
    .filter((token) => token && !excludedTokens.has(token))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function loadSpeedSignature(loadIndex: unknown, secondaryLoadIndex: unknown, speedSymbol: unknown): string {
  const primary = normalizeLoadIndex(loadIndex);
  const secondary = normalizeLoadIndex(secondaryLoadIndex);
  const load = primary ? primary + (secondary && secondary !== primary ? '/' + secondary : '') : '';
  const speed = normalizeSpeedSymbol(speedSymbol);
  return load + '|' + speed;
}

function listingKey(listing: OtotaListing): string {
  const size = extractSize(listing.product_name) || extractSize(listing.size_label);
  const load = normalizeLoadIndex(listing.load_index);
  const speed = normalizeSpeedSymbol(listing.speed_symbol);
  const model = modelSignature(listing.product_name, listing.brand);
  if (!size || !load || !speed || !model) return '';
  return [
    normalizeText(listing.brand),
    size,
    load + '|' + speed,
    model,
  ].join('::');
}

const listingsByKey = new Map<string, OtotaListing[]>();
for (const listing of snapshot.products || []) {
  const key = listingKey(listing);
  if (!key) continue;
  const current = listingsByKey.get(key) || [];
  current.push(listing);
  listingsByKey.set(key, current);
}

export function getOtotaPriceMatch(product: TireProduct): OtotaPriceMatch | null {
  const productWithCodes = product as TireProduct & { sku_codes?: unknown[] };
  const skuValues = [product.sku, ...(productWithCodes.sku_codes || [])];
  const model = modelSignature(product.name, product.brand_name, skuValues);
  const size = sizeSignature(product);
  const loadSpeed = loadSpeedSignature(product.load_index, product.secondary_load_index, product.speed_symbol);

  if (!model || !size || loadSpeed === '|') return null;

  const key = [
    normalizeText(product.brand_name),
    size,
    loadSpeed,
    model,
  ].join('::');
  const candidates = listingsByKey.get(key) || [];
  if (candidates.length !== 1) return null;

  const listing = candidates[0];
  const priceVnd = listing.display_price_vnd ?? listing.sale_price_vnd ?? listing.regular_price_vnd ?? null;
  return {
    status: 'matched',
    productName: listing.product_name,
    productUrl: listing.product_url || '',
    priceVnd: Number.isFinite(Number(priceVnd)) && Number(priceVnd) > 0 ? Number(priceVnd) : null,
    priceText: listing.price_text || null,
    stockStatus: listing.stock_status || null,
    snapshotAt: snapshot.scraped_at,
    matchMethod: 'brand+model+size+LI/SI',
  };
}

export function getOtotaPriceSnapshotAt(): string {
  return snapshot.scraped_at;
}
