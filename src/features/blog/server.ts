import { cache } from "react";
import type { Blog } from "@/features/blog/type";
import type { Category } from "@/features/category/type";
import type { PageResult } from "@/common/type";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "http://localhost:8010/api/v1";

export const getPublishedBlogBySlugServer = cache(async (slug: string): Promise<Blog | null> => {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs/slug/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });
    console.log(res);
    if (!res.ok) return null;
    return (await res.json()) as Blog;
  } catch (e) {
    console.log(e);
    return null;
  }
});

export const getCategoryByIdServer = cache(async (categoryId: string): Promise<Category | null> => {
  try {
    const res = await fetch(`${API_BASE_URL}/categories/${categoryId}`, {
      next: { revalidate: 300 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return null;
    return (await res.json()) as Category;
  } catch {
    return null;
  }
});

export async function getRelatedPublishedBlogsServer(
  categoryId: string | null,
  excludeBlogId: string
): Promise<Blog[]> {
  try {
    const params = new URLSearchParams({
      page: "0",
      size: "4",
      status: "PUBLISHED",
    });
    if (categoryId) {
      params.set("categoryId", categoryId);
    }

    const res = await fetch(`${API_BASE_URL}/blogs?${params.toString()}`, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return [];
    const pageResult = (await res.json()) as PageResult<string>;

    const candidateIds = pageResult.items.filter((id) => id !== excludeBlogId).slice(0, 3);

    const blogs = await Promise.all(
      candidateIds.map(async (id) => {
        const blogRes = await fetch(`${API_BASE_URL}/blogs/${id}`, {
          next: { revalidate: 60 },
          headers: { Accept: "application/json" },
        });
        if (!blogRes.ok) return null;
        return (await blogRes.json()) as Blog;
      })
    );

    return blogs.filter((b): b is Blog => Boolean(b));
  } catch {
    return [];
  }
}

export async function getLatestPublishedBlogsServer(
  limit = 3
): Promise<Array<{ blog: Blog; category: Category | null }>> {
  try {
    const params = new URLSearchParams({
      page: "0",
      size: String(limit),
      status: "PUBLISHED",
    });

    const res = await fetch(`${API_BASE_URL}/blogs?${params.toString()}`, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return [];
    const pageResult = (await res.json()) as PageResult<string>;

    const items = await Promise.all(
      pageResult.items.map(async (id) => {
        const blogRes = await fetch(`${API_BASE_URL}/blogs/${id}`, {
          next: { revalidate: 60 },
          headers: { Accept: "application/json" },
        });
        if (!blogRes.ok) return null;

        const blog = (await blogRes.json()) as Blog;
        const category = blog.categoryId ? await getCategoryByIdServer(blog.categoryId) : null;

        return { blog, category };
      })
    );

    return items.filter((item): item is { blog: Blog; category: Category | null } => Boolean(item));
  } catch {
    return [];
  }
}
