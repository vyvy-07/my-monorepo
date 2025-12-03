import { fetchListWebsite } from '../services/listWebsite';
export interface DomainConfig {
  siteUrl: string;
  apiUrl: string;
  websiteId: string;
  title: string;
  description: string;
  imageMain: string;
  useNextImage: boolean;
  checkApi: string;
  colorWebsite: string;
  publicApiUri: string;
  favicon: string;
}

// cache trong server memory
let domainCache: Record<string, any> | null = null;
let domainCachePromise: Promise<any> | null;
let lastFetchTime = 0;

const CACHE_TTL = 10 * 60 * 1000; // 10 phút

export async function initDomainConfig() {
  const now = Date.now();

  // nếu cache còn hạn thì trả luôn
  if (domainCache && now - lastFetchTime < CACHE_TTL) {
    return domainCache;
  }

  // nếu đang có request fetch thì chờ nó xong
  if (domainCachePromise) {
    return domainCachePromise;
  }

  // gọi API và cache kết quả
  domainCachePromise = fetchListWebsite()
    .then((data) => {
      domainCache = data;
      lastFetchTime = Date.now();
      return data;
    })
    .finally(() => {
      domainCachePromise = null; // reset để lần sau có thể fetch mới
    });
  return domainCachePromise;
}

export async function getSiteFromHeaders(urlOrHost?: string) {
  const cache = await initDomainConfig();
  let cleanHost = '';
  try {
    if (urlOrHost?.startsWith('http')) {
      cleanHost = new URL(urlOrHost).hostname;
    } else {
      cleanHost = (urlOrHost || '').split(':')[0];
    }
  } catch {
    cleanHost = urlOrHost || '';
  }

  return cache?.[cleanHost] || null;
}
