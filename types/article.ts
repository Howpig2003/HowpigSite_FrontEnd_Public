export type Option = { id: number; name: string };

export type ArticleItem = {
  id: number;
  title: string;
  content: string;       // 確保所有地方都有 content 屬性以保持一致
  view_count: number;
  tags: Option[];
  skills: Option[];
};