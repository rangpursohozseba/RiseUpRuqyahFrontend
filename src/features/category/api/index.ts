import type {
  Category,
  CategoryCreateRequest,
  CategoryPatchRequest,
  CategoryStatus,
  CategoryUpdateRequest,
} from "@/features/category/type";
import { apiClient } from "@/lib/api/apiClient";
import { PageResult } from "@/common/type";

const API_BASE = "/categories";

function CategoryApi() {
  return {
    async getPage(
      page = 0,
      size = 10,
      status?: CategoryStatus | null,
      search?: string
    ): Promise<PageResult<string>> {
      const params: Record<string, string | number | boolean> = { page, size, idsOnly: true };
      if (status) {
        params.status = status;
      }
      if (search) {
        params.search = search;
      }

      const res = await apiClient.get<PageResult<string>>(API_BASE, { params });
      return res.data;
    },

    async getById(categoryId: string): Promise<Category> {
      const res = await apiClient.get<Category>(`${API_BASE}/${categoryId}`);
      return res.data;
    },

    async create(payload: CategoryCreateRequest): Promise<Category> {
      const res = await apiClient.post<Category>(API_BASE, payload);
      return res.data;
    },

    async update(categoryId: string, payload: CategoryUpdateRequest): Promise<Category> {
      const res = await apiClient.put<Category>(`${API_BASE}/${categoryId}`, payload);
      return res.data;
    },

    async patch(categoryId: string, payload: CategoryPatchRequest): Promise<Category> {
      const res = await apiClient.patch<Category>(`${API_BASE}/${categoryId}`, payload);
      return res.data;
    },

    async delete(categoryId: string): Promise<void> {
      await apiClient.delete<void>(`${API_BASE}/${categoryId}`);
    },
  };
}

export const categoryApi = CategoryApi();
