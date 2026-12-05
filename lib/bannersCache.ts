// Simple in-memory cache for banners API
let cachedBanners: any = null;
let bannersCacheExpiry = 0;
const BANNERS_CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export function getCachedBanners(): any[] | null {
  if (cachedBanners && bannersCacheExpiry > Date.now()) {
    return cachedBanners;
  }
  return null;
}

export function setCachedBanners(banners: any[]) {
  cachedBanners = banners;
  bannersCacheExpiry = Date.now() + BANNERS_CACHE_TTL;
}

export function invalidateBannersCache() {
  cachedBanners = null;
  bannersCacheExpiry = 0;
}
