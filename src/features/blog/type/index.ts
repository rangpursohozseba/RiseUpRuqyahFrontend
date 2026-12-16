export type BlogStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface Blog {
  id: string;
  categoryId: string | null;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string | null;
  readingTimeMin: number;
  featured: boolean;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  status: BlogStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BlogCreateRequest {
  categoryId?: string | null;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  coverImageUrl?: string | null;
  readingTimeMin?: number;
  featured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  status?: BlogStatus;
}

export interface BlogUpdateRequest {
  categoryId?: string | null;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  coverImageUrl?: string | null;
  readingTimeMin?: number;
  featured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  status: BlogStatus;
}

export interface BlogPatchRequest {
  categoryId?: string | null;
  clearCategory?: boolean;
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  coverImageUrl?: string | null;
  readingTimeMin?: number;
  featured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  status?: BlogStatus;
}
