// Simple in-memory cache for brands API
let cachedBrands: any = null;
let brandsCacheExpiry = 0;
const BRANDS_CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export function getCachedBrands(): any[] | null {
  if (cachedBrands && brandsCacheExpiry > Date.now()) {
    return cachedBrands;
  }
  return null;
}

export function setCachedBrands(brands: any[]) {
  cachedBrands = brands;
  brandsCacheExpiry = Date.now() + BRANDS_CACHE_TTL;
}

export function invalidateBrandsCache() {
  cachedBrands = null;
  brandsCacheExpiry = 0;
}
