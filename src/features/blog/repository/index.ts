import { initCache } from "@/lib/cache/MemoryCache";
import {
  Blog,
  BlogCreateRequest,
  BlogPatchRequest,
  BlogStatus,
  BlogUpdateRequest,
} from "@/features/blog/type";
import { blogApi } from "@/features/blog/api";

export const blogCache = initCache<Blog>("blogs", 5 * 60 * 1000);

export function BlogRepository() {
  return {
    async create(blog: BlogCreateRequest) {
      const req = await blogApi.create(blog);
      return blogCache.set(req.id, req);
    },

    async update(blogId: string, blog: BlogUpdateRequest) {
      const req = await blogApi.update(blogId, blog);
      return blogCache.set(req.id, req);
    },

    async patch(blogId: string, blog: BlogPatchRequest) {
      const req = await blogApi.patch(blogId, blog);
      return blogCache.set(req.id, req);
    },

    async updateStatus(blogId: string, status: BlogStatus) {
      const req = await blogApi.patch(blogId, { status });
      return blogCache.set(req.id, req);
    },

    async toggleFeatured(blogId: string, featured: boolean) {
      const req = await blogApi.patch(blogId, { featured });
      return blogCache.set(req.id, req);
    },

    async delete(blogId: string) {
      await blogApi.delete(blogId);
      blogCache.remove(blogId);
    },

    async getById(blogId: string, forceRefresh = false): Promise<Blog> {
      if (!forceRefresh) {
        const cached = blogCache.get(blogId);
        if (cached) return cached;
      }
      const blog = await blogApi.getById(blogId);
      return blogCache.set(blog.id, blog);
    },

    async getPublishedBySlug(slug: string): Promise<Blog> {
      const blog = await blogApi.getPublishedBySlug(slug);
      return blogCache.set(blog.id, blog);
    },

    async refresh(blogId: string): Promise<Blog> {
      const blog = await blogApi.getById(blogId);
      return blogCache.set(blog.id, blog);
    },
  };
}

export const blogRepository = BlogRepository();
