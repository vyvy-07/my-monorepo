import type { ReactNode } from 'react';
import type { Article } from './Article';
import type { QueryType } from './queryType';
import type { Category } from './category';
import type { LayoutType } from './layoutPage';

export interface PropsGlobal {
  isReverse?: boolean;
  hasAds?: boolean;
  hiddenIcon?: boolean;
  catePrefix?: boolean;
  handleClick?: () => void;
  dataLayout?: any;
  hasImg?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  id?: string;
  isLink?: boolean;
  reverseTwoRow?: boolean;
  styleImg?: string;
  title?: string;

  titleSide?: string;
  url?: string;
  titleCenter?: boolean;
  dataLayoutMain?: QueryType;
  dataLayoutSide?: QueryType;
  posts?: Article[];
  layoutPage?: LayoutType;
  lineUnderTitle?: boolean;
  hasTitle?: boolean;
  iconType?: string;

  lineLeft?: boolean;
  hasBorder?: boolean;
  lineBreak?: boolean;
  hasModifiedFirstPost?: boolean;
  hasContent?: string;
  children?: ReactNode;
  hasMiniArticle?: boolean;
  className?: string;
  changeColor?: boolean;
  cateAlias?: string;
  hasCate?: boolean;
  hasDate?: boolean;
  hasSapo?: boolean;

  titleStyle?: string;
  dateStyle?: string;
  cateStyle?: string;
  subtitleStyle?: string;
  sapoStyle?: string;
  align?: string;
  dataArticle?: Article;
  dataCategory?: Category[];
  postsSide?: Article[];
}
