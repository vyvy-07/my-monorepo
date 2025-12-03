export interface Article {
  id: string;
  title?: string;
  type?: string;
  shortId?: string;
  alias?: string;
  publicationTime?: number;
  hasSapo?: boolean;
  prefixTitle?: string;
  sapo?: string;
  excerpt?: string;
  featuredImage?: string;
  external: string;
  postContent?: string;
  tags?: string[];
  featuredMedia?: {
    id?: string;
    alt?: string;
    name?: string;
    description?: string;
    type?: string;
    resolutions?: {
      low: {
        uri: string;
      };
      medium: {
        uri: string;
      };
      high: {
        uri: string;
      };
      original: {
        uri: string;
      };
    };
  };

  category?: {
    categoryId?: string;
    categoryAlias?: string;
    categoryName?: string;
    parentCates?: [];
  };
  penName?: string;
  copyright?: string;
  alterCateIds?: [];
  trash?: boolean;
  postMedia?: {
    name?: string;
    file?: string;
    type?: string;
    caption?: string;
    // disableAd: boolean;
  }[];
  hasAudio?: string;
  articleGA?: { DAY?: [{}]; HOUR?: {} };
}
