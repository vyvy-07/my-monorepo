import ArticleCard from '@/components/ui/CardPost';
import HomeA from '@/components/HomePage/HomeA';
import { getSiteFromHeaders } from '@/helper/getSiteFromHeaders';
import { fetchArticles } from '@/services/article';
import type { Article } from '@/types/Article';
import { headers } from 'next/headers';

const ArticlePage = async () => {
  const requestHeaders = await headers();

  const site = await getSiteFromHeaders(requestHeaders);
  const payload = {
    limit: 4,
    skip: 0,
  };
  const signal = null;
  const data = await fetchArticles({ signal }, site, payload);
  console.log('data :>> ', data);
  const listArt = data;
  return (
    // <HydrationBoundary state={dehydratedState}>
    <div className="grid grid-cols-12 gap-3 items-start">
      {listArt &&
        listArt?.map((item: Article, index: number) => {
          return (
            <ArticleCard
              className="col-span-3"
              key={item?.id || index}
              dataArticle={item}
            />
          );
        })}
      <HomeA site={site} />
    </div>
    // 123
    // </HydrationBoundary>
  );
};

export default ArticlePage;
