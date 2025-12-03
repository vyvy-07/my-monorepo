import { parseParams } from '@/helper/parseParams';
import { fetchArticles } from '@/services/article';
import type { DomainConfig } from '@/helper/site';
import type { QueryType } from '@/types/queryType';
import { useQuery } from '@tanstack/react-query';

// export const useFetchArticleList = (
//   site: DomainConfig,
//   queryList: QueryType
// ) => {
//   const params = parseParams(queryList, 8);
//   const qrKey = queryList?.cateId ?? queryList?.cateAlias;
//   return useQuery({
//     queryKey: ['articles', qrKey, params],
//     queryFn: ({ signal }) => fetchArticles({ signal }, site, params),
//     enabled: !!site?.publicApiUri, // chỉ chạy khi site hợp lệ
//   });
// };

export const useFetchArticleList = (
  site: DomainConfig,
  queryList: QueryType
) => {
  const params = parseParams(queryList, 8);
  const qrKey = queryList?.cateId ?? queryList?.cateAlias;
  useQuery({
    queryKey: ['articles', qrKey, site.websiteId, params],
    queryFn: ({ signal }) => fetchArticles({ signal }, site, params),
    enabled: !!site?.publicApiUri, // chỉ chạy khi site hợp lệ
  });
};
