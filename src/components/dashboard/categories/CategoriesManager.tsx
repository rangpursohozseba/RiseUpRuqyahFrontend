"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Plus, Search, FolderOpen, X, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { PageResult } from "@/common/type";
import { Category, CategoryStatus } from "@/features/category/type";
import { categoryApi } from "@/features/category/api";
import CategoryCard from "@/components/dashboard/categories/CategoryCard";
import CategoryCreateEditModal from "@/components/dashboard/categories/CategoryCreateEditModal";

const STATUS_FILTERS: { label: string; value: CategoryStatus | null }[] = [
  { label: "All", value: null },
  { label: "Active", value: "ACTIVE" },
  { label: "Hidden", value: "HIDDEN" },
];

export default function CategoriesManager() {
  const [pageResult, setPageResult] = useState<PageResult<string>>();
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<CategoryStatus | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredCategories = pageResult?.items ?? [];

  // Debounce search input and reset to first page
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(0);
      setDebouncedSearch(searchQuery.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await categoryApi.getPage(
        page,
        10,
        filterStatus ?? undefined,
        debouncedSearch || undefined
      );
      setPageResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load categories");
    } finally {
      setLoading(false);
    }
  }, [page, filterStatus, debouncedSearch]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleStatusFilterChange = (nextStatus: CategoryStatus | null) => {
    setPage(0);
    setFilterStatus(nextStatus);
  };

  const handleOnItemDelete = (categoryId: string) => {
    setPageResult((prevState) => {
      if (!prevState) return prevState;

      const items = prevState.items.filter((id) => id !== categoryId);
      const totalElements = Math.max(0, prevState.totalElements - 1);
      const totalPages = prevState.size > 0 ? Math.ceil(totalElements / prevState.size) : 0;

      return {
        ...prevState,
        items,
        totalElements,
        totalPages,
        hasNext: prevState.page + 1 < totalPages,
      };
    });
  };

  const handleOnItemSave = (category: Category) => {
    setPageResult((prevState) => {
      if (!prevState) return prevState;

      if (prevState.items.includes(category.id)) {
        return prevState;
      }

      const items = [category.id, ...prevState.items].slice(0, prevState.size);
      const totalElements = prevState.totalElements + 1;
      const totalPages = prevState.size > 0 ? Math.ceil(totalElements / prevState.size) : 0;

      return {
        ...prevState,
        items,
        totalElements,
        totalPages,
        hasNext: prevState.page + 1 < totalPages,
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-foreground font-serif text-2xl font-bold tracking-tight sm:text-3xl">
            Categories
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Organize Rise Up Ruqyah articles into clear topic pillars (
            {pageResult?.totalElements ?? 0}{" "}
            {pageResult?.totalElements === 1 ? "category" : "categories"}).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="bg-secondary text-secondary-foreground inline-flex items-center justify-center gap-2 self-start rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>New Category</span>
        </button>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="border-destructive/30 bg-destructive/10 text-destructive flex items-center justify-between rounded-xl border px-4 py-3 text-sm">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="hover:opacity-75"
            aria-label="Dismiss error"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search & Status Filter Bar */}
      <div className="bg-card border-border flex flex-col justify-between gap-3 rounded-xl border p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative max-w-md flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search categories by name, description, or slug..."
            className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-primary w-full rounded-lg border py-2 pr-8 pl-9 text-sm focus:ring-2 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2.5 -translate-y-1/2"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {STATUS_FILTERS.map((item) => {
            const active = filterStatus === item.value;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleStatusFilterChange(item.value)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories Grid */}
      {loading ? (
        <div className="bg-card border-border flex items-center justify-center rounded-xl border p-12 shadow-sm">
          <Loader2 className="text-primary h-6 w-6 animate-spin" />
        </div>
      ) : filteredCategories.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredCategories.map((categoryId) => (
              <CategoryCard
                key={categoryId}
                categoryId={categoryId}
                onDeleted={handleOnItemDelete}
              />
            ))}
          </div>

          {/* Pagination Footer */}
          {pageResult && pageResult.totalPages > 1 && (
            <div className="bg-card border-border flex items-center justify-between rounded-xl border px-4 py-3 text-sm shadow-sm">
              <span className="text-muted-foreground">
                Page <strong className="text-foreground">{pageResult.page + 1}</strong> of{" "}
                <strong className="text-foreground">{pageResult.totalPages}</strong>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!pageResult.hasPrevious}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  className="border-border bg-background text-foreground hover:bg-muted inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  disabled={!pageResult.hasNext}
                  onClick={() => setPage((p) => p + 1)}
                  className="border-border bg-background text-foreground hover:bg-muted inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="bg-card border-border rounded-xl border p-12 text-center shadow-sm">
          <FolderOpen className="text-muted-foreground mx-auto mb-2 h-8 w-8 opacity-60" />
          <p className="text-foreground text-sm font-medium">
            {debouncedSearch || filterStatus
              ? "No matching categories found"
              : "No categories created yet"}
          </p>
          <p className="text-muted-foreground mt-1 text-xs">
            {debouncedSearch || filterStatus
              ? "Try adjusting your search keyword or status filter."
              : "Click New Category to add your first topic pillar."}
          </p>
        </div>
      )}

      <CategoryCreateEditModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={handleOnItemSave}
      />
    </div>
  );
}
