'use client';
import ArticleCard from '@/components/ui/CardPost';
import { useGetAll } from '@/hooks/useGetDataHook';
import { ARTICLE } from '@/services/article';
import type { Article } from '@/types/Article';

const HomeA = ({ site }: any) => {
  const payload = { limit: 4, skip: 7 };
  const { data } = useGetAll(ARTICLE?.getArticle(), site, payload, '123');
  return (
    <div>
      homeA
      {data?.length > 0 &&
        data?.map((item: Article, index: number) => {
          return (
            <ArticleCard
              className="col-span-3"
              key={item?.id || index}
              dataArticle={item}
            />
          );
        })}
    </div>
  );
};

export default HomeA;
