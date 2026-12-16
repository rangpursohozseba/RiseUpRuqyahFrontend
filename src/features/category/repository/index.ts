import { initCache } from "@/lib/cache/MemoryCache";
import {
  Category,
  CategoryCreateRequest,
  CategoryStatus,
  CategoryUpdateRequest,
} from "@/features/category/type";
import { categoryApi } from "@/features/category/api";

export const categoryCache = initCache<Category>("category", 5 * 60 * 1000);

export function CategoryRepository() {
  return {
    async create(category: CategoryCreateRequest) {
      const req = await categoryApi.create(category);
      return categoryCache.set(req.id, req);
    },

    async update(categoryId: string, category: CategoryUpdateRequest) {
      const req = await categoryApi.update(categoryId, category);
      return categoryCache.set(req.id, req);
    },

    async updateStatus(categoryId: string, status: CategoryStatus) {
      const req = await categoryApi.patch(categoryId, { status });
      return categoryCache.set(req.id, req);
    },

    async delete(categoryId: string) {
      await categoryApi.delete(categoryId);
      categoryCache.remove(categoryId);
    },

    async getById(categoryId: string, forceRefresh = false): Promise<Category> {
      if (!forceRefresh) {
        const cached = categoryCache.get(categoryId);
        if (cached) return cached;
      }
      const category = await categoryApi.getById(categoryId);
      return categoryCache.set(category.id, category);
    },

    async refresh(categoryId: string): Promise<Category> {
      const category = await categoryApi.getById(categoryId);
      return categoryCache.set(category.id, category);
    },
  };
}

export const categoryRepository = CategoryRepository();
