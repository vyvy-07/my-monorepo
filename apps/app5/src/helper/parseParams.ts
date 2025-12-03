import type { QueryType } from '@/types/queryType';

export const parseParams = (objList: QueryType, limit: number) => {
  let queryParams: QueryType = {};
  // queryParams.limit = limit;
  queryParams.skip = objList?.skip ?? 0;
  switch (objList?.listType ?? '') {
    case 'Tin nổi bật':
      queryParams.sort = 'isFeatured=desc,publicationTime=desc';
      break;
    case 'Xem nhiều nhất':
      queryParams.sort = 'viewTop=desc';
      break;
    case 'Tương tác nhiều nhất':
      queryParams.sort = 'commentCount=desc,publicationTime=desc';
      break;
    case 'Tin hỗn hợp':
      queryParams.sort = 'publicationTime=desc,isFeatured=desc';
      break;
    default:
      queryParams.sort = 'publicationTime=desc,isFeature=false';
  }
  const categoryIds = [
    objList?.cateId,
    objList?.refIds,
    objList?.cateRefIds,
    objList?.categoryIds,
  ]
    .toString()
    .split(',')
    .filter(Boolean)
    .join(',');

  queryParams.limit = objList?.limit ?? limit;
  queryParams.tagIds = objList?.tagIds?.toString() ?? '';
  queryParams.categoryId = objList?.cateId ?? objList?.cateAlias ?? '';
  queryParams.categoryIds = categoryIds?.toString() ?? '';
  queryParams.type = objList?.type ?? '';
  queryParams.types = objList?.types?.toString() ?? '';
  queryParams.includeChildCate = objList?.includeChildCate ?? true;
  queryParams.isRandomArrange = objList?.randomArrange ?? false;
  queryParams.notIncludeArticleIds =
    objList?.notIncludeArticleIds?.toString() ?? '';
  queryParams.composingTypes = objList?.composingTypes?.toString() ?? '';
  queryParams.composingType = objList?.composingType ?? '';
  objList?.fixedArticleIds && objList?.fixedArticleIds?.toString().trim() !== ''
    ? (queryParams.fixedArticleIds = objList?.fixedArticleIds?.toString())
    : '';
  objList?.articleIds && objList?.articleIds?.toString().trim() !== ''
    ? (queryParams.articleIds = objList?.articleIds?.toString())
    : null;
  return queryParams;
};
