import { apiClient } from "@/lib/api/apiClient";
import { PageResult } from "@/common/type";
import {
  Blog,
  BlogCreateRequest,
  BlogPatchRequest,
  BlogStatus,
  BlogUpdateRequest,
} from "@/features/blog/type";

const API_BASE = "/blogs";

function BlogApi() {
  return {
    async getPage(
      page = 0,
      size = 10,
      status?: BlogStatus | null,
      categoryId?: string | null,
      featured?: boolean | null,
      search?: string
    ): Promise<PageResult<string>> {
      const params: Record<string, string | number | boolean> = { page, size };
      if (status) {
        params.status = status;
      }
      if (categoryId) {
        params.categoryId = categoryId;
      }
      if (featured !== null && featured !== undefined) {
        params.featured = featured;
      }
      if (search && search.trim()) {
        params.search = search.trim();
      }

      const res = await apiClient.get<PageResult<string>>(API_BASE, { params });
      return res.data;
    },

    async getById(blogId: string): Promise<Blog> {
      const res = await apiClient.get<Blog>(`${API_BASE}/${blogId}`);
      return res.data;
    },

    async getPublishedBySlug(slug: string): Promise<Blog> {
      const res = await apiClient.get<Blog>(`${API_BASE}/slug/${encodeURIComponent(slug)}`);
      return res.data;
    },

    async create(payload: BlogCreateRequest): Promise<Blog> {
      const res = await apiClient.post<Blog>(API_BASE, payload);
      return res.data;
    },

    async update(blogId: string, payload: BlogUpdateRequest): Promise<Blog> {
      const res = await apiClient.put<Blog>(`${API_BASE}/${blogId}`, payload);
      return res.data;
    },

    async patch(blogId: string, payload: BlogPatchRequest): Promise<Blog> {
      const res = await apiClient.patch<Blog>(`${API_BASE}/${blogId}`, payload);
      return res.data;
    },

    async delete(blogId: string): Promise<void> {
      await apiClient.delete<void>(`${API_BASE}/${blogId}`);
    },
  };
}

export const blogApi = BlogApi();
