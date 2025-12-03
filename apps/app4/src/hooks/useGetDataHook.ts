import type { QueryType } from '@/types/queryType';
import type { DomainConfig } from '../helper/site';
import { parseParams } from '@/helper/parseParams';
import { useQuery } from '@tanstack/react-query';
export const useGetAll = (
  url: string,
  site: DomainConfig,
  queryList?: QueryType,
  key?: string
) => {
  const params = queryList && parseParams(queryList, 8);
  return useQuery({
    queryKey: [key, params],
    queryFn: ({ signal }) => GetData({ signal }, url, site, params),
    enabled: !!site, // chỉ chạy khi site hợp lệ
  });
};
export async function GetData(
  { signal }: { signal: AbortSignal | null },
  url: string,
  site: DomainConfig,
  payload?: QueryType | undefined
) {
  try {
    const queryString = new URLSearchParams(payload as any).toString();
    const uriApiFull = `${site?.publicApiUri}/${url}${
      queryString ? `${queryString}` : ''
    }`;
    const res = await fetch(uriApiFull, {
      next: { revalidate: 60 },
      headers: {
        'X-Website-Id': site?.websiteId ?? '',
      },
      signal,
      method: 'GET',
    });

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
