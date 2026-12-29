import { gunzipSync } from 'node:zlib';

export const TIRE_LIBRARY_URL =
  'https://pub-c6b367d25956410cb059bef089e610a5.r2.dev/assets/data/lostproject-tire-library-v2.json.gz';

export type TireImage = {
  image_id: string;
  display_order: number;
  source_filename?: string | null;
  target_public_path: string;
  mime_type?: string;
};

export type TireProduct = {
  id: string;
  sku?: string | null;
  name: string;
  brand_id: string;
  brand_name: string;
  tire_size?: string | null;
  tire_size_raw?: string | null;
  width?: number | null;
  aspect_ratio?: number | null;
  construction?: string | null;
  rim_diameter_in?: number | null;
  load_index?: number | null;
  secondary_load_index?: number | null;
  speed_symbol?: string | null;
  ply_rating?: string | number | null;
  xl?: boolean | null;
  run_flat?: boolean | null;
  tubeless?: boolean | null;
  price?: number | null;
  pricing_status?: string | null;
  stock_status?: string | null;
  image_count: number;
  review_required: boolean;
  review_notes?: string[] | null;
  publication_status?: string;
  images: TireImage[];
};

export type TireLibraryData = {
  schema_version: number;
  asset_base_url: string;
  asset_prefix: string;
  summary: {
    product_count: number;
    brand_count: number;
    image_count: number;
    imported_product_prices_available: number;
    imported_product_prices_missing: number;
  };
  brands: Array<{
    brand_id: string;
    name: string;
    slug: string;
    product_count: number;
    image_count: number;
    registry_status?: string;
  }>;
  price_lookup_sources: Array<{
    name: string;
    source_url: string;
    snapshot_at: string;
    catalogue_records: number;
    records_with_published_price: number;
    records_without_published_price: number;
    brands_covered: string[];
    sku_available_in_feed: boolean;
    join_status: string;
    safe_lookup_method: string;
    warning: string;
  }>;
  products: TireProduct[];
};

let cachedCatalog: Promise<TireLibraryData> | undefined;

export function getTireLibrary(): Promise<TireLibraryData> {
  if (!cachedCatalog) {
    cachedCatalog = (async () => {
      const response = await fetch(TIRE_LIBRARY_URL, {
        headers: { Accept: 'application/gzip' },
      });
      if (!response.ok) {
        throw new Error('Unable to load LOSTPROJECT tire data from R2: HTTP ' + response.status);
      }

      const bytes = new Uint8Array(await response.arrayBuffer());
      let decoded: string;
      try {
        decoded = gunzipSync(bytes).toString('utf8');
      } catch {
        // Some HTTP layers transparently decode content-encoding gzip.
        decoded = new TextDecoder().decode(bytes);
      }

      const data = JSON.parse(decoded) as TireLibraryData;
      if (data.schema_version !== 2) {
        throw new Error('Unsupported LOSTPROJECT tire library schema: ' + data.schema_version);
      }
      if (!Array.isArray(data.products) || data.products.length !== Number(data.summary?.product_count)) {
        throw new Error('Tire library product count does not match its metadata.');
      }
      if (!data.asset_base_url || !data.asset_prefix || !Array.isArray(data.brands)) {
        throw new Error('Tire library is missing its asset or brand registry metadata.');
      }

      const ids = new Set<string>();
      const images = data.products.reduce((sum, product) => {
        if (!product.id || !product.name || !product.brand_name || !Array.isArray(product.images)) {
          throw new Error('A tire product has incomplete identity or image metadata.');
        }
        if (ids.has(product.id)) throw new Error('Duplicate tire product id: ' + product.id);
        ids.add(product.id);
        if (Number(product.image_count) !== product.images.length) {
          throw new Error('Image count mismatch for product ' + product.id);
        }
        for (const image of product.images) {
          if (!image.target_public_path?.startsWith(data.asset_prefix)) {
            throw new Error('Image target path is outside the declared R2 prefix: ' + product.id);
          }
        }
        return sum + product.images.length;
      }, 0);

      if (images !== Number(data.summary.image_count)) {
        throw new Error('Tire library image count does not match its metadata.');
      }

      const slugs = data.products.map(getTireProductSlug);
      if (new Set(slugs).size !== slugs.length) {
        throw new Error('Generated tire product slugs are not unique.');
      }
      return data;
    })();
  }

  return cachedCatalog.catch((error) => {
    cachedCatalog = undefined;
    throw error;
  });
}

export function getTireProductSlug(product: Pick<TireProduct, 'id' | 'name'>): string {
  const name = String(product.name || '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
    .replace(/-+$/g, '');
  return name + '-' + String(product.id).slice(-8);
}

export function getTireProductPath(product: Pick<TireProduct, 'id' | 'name'>): string {
  return 'lop-xe/' + getTireProductSlug(product) + '/';
}

export function getTireImageUrl(assetBaseUrl: string, image?: TireImage | null): string {
  if (!image?.target_public_path) return '';
  return assetBaseUrl.replace(/\/+$/g, '') + '/' +
    image.target_public_path.replace(/^\/+/g, '').split('/').map(encodeURIComponent).join('/');
}

export function getTirePriceLookupHref(
  product: Pick<TireProduct, 'brand_name' | 'tire_size'>,
  base: string,
  coveredBrands: string[],
): string {
  if (!coveredBrands.includes(product.brand_name)) return '';
  const query = [product.brand_name, product.tire_size].filter(Boolean).join(' ');
  return base + 'lop-xe/?q=' + encodeURIComponent(query) + '#san-pham';
}
