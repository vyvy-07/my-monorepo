import type { QueryType } from '@/types/queryType';
import type { DomainConfig } from '../helper/site';

export const ARTICLE = {
  getArticle(payload?: QueryType) {
    const queryString = new URLSearchParams(payload as any).toString();
    return `public/article/listing?${queryString?.toString()}`;
  },
};

export async function fetchArticles(
  { signal }: { signal: AbortSignal | null },
  site: DomainConfig,
  payload?: QueryType
) {
  try {
    const queryString = new URLSearchParams(payload as any).toString();
    const url = `${site?.publicApiUri}/public/article/listing${
      queryString ? `?${queryString}` : ''
    }`;

    console.log('Fetch URL:', url);

    const res = await fetch(url, {
      next: { revalidate: 60 },

      headers: {
        'X-Website-Id': site?.websiteId ?? '',
      },
      signal,
      method: 'GET',
    } as RequestInit);

    if (!res.ok) {
      console.error('❌ Fetch failed:', res.status, res.statusText);
      throw new Error('Failed to fetch articles');
    }
    const data = await res.json();
    return data?.result;
  } catch (error) {
    console.error('fetchArticles error:', error);
    return null;
  }
}
