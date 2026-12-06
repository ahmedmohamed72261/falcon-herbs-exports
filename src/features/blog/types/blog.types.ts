export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  day: string;
  monthYear: string;
  author: string;
  commentsCount: number;
  category: string;
  image: string;
  featured?: boolean;
}
