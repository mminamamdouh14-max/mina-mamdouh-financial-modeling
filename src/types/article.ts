export type ContentType = "article" | "template";

export interface ContentItem {
  slug: string;
  type: ContentType;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content?: string[];
  requiresEmail?: boolean;
}
