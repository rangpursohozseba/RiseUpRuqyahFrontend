"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Filter,
  Trash2,
  BookOpen,
  CheckSquare,
  Square,
  X,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { PageResult } from "@/common/type";
import { Blog, BlogStatus } from "@/features/blog/type";
import { blogApi } from "@/features/blog/api";
import { blogCache, blogRepository } from "@/features/blog/repository";
import { Category } from "@/features/category/type";
import { categoryApi } from "@/features/category/api";
import { categoryRepository } from "@/features/category/repository";
import BlogTableRow from "@/components/dashboard/blogs/BlogTableRow";
import BlogMobileCard from "@/components/dashboard/blogs/BlogMobileCard";
import BlogDeleteModal from "@/components/dashboard/blogs/BlogDeleteModal";

const STATUS_TABS: Array<{ label: string; value: BlogStatus | null }> = [
  { label: "All", value: null },
  { label: "Published", value: "PUBLISHED" },
  { label: "Draft", value: "DRAFT" },
  { label: "Archived", value: "ARCHIVED" },
];

export default function PostsManager() {
  const [pageResult, setPageResult] = useState<PageResult<string>>();
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeStatus, setActiveStatus] = useState<BlogStatus | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [categories, setCategories] = useState<Category[]>([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [blogsToDelete, setBlogsToDelete] = useState<Blog[]>([]);

  const blogIds = pageResult?.items ?? [];

  // Load categories for the filter dropdown
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await categoryApi.getPage(0, 100);
        const loaded = await Promise.all(res.items.map((id) => categoryRepository.getById(id)));
        if (active) setCategories(loaded);
      } catch {
        // Non-blocking: dropdown stays at "All Categories" if fetch fails
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Debounce search query and reset page
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(0);
      setDebouncedSearch(searchQuery.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await blogApi.getPage(
        page,
        10,
        activeStatus,
        selectedCategoryId || null,
        null,
        debouncedSearch || undefined
      );
      setPageResult(result);
      setSelectedIds([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load articles");
    } finally {
      setLoading(false);
    }
  }, [page, activeStatus, selectedCategoryId, debouncedSearch]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const handleStatusChange = (status: BlogStatus | null) => {
    setPage(0);
    setActiveStatus(status);
  };

  const handleCategoryChange = (categoryId: string) => {
    setPage(0);
    setSelectedCategoryId(categoryId);
  };

  const allVisibleSelected = blogIds.length > 0 && blogIds.every((id) => selectedIds.includes(id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !blogIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...blogIds])));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    const resolved = await Promise.all(
      selectedIds.map((id) => blogCache.get(id) ?? blogRepository.getById(id))
    );
    setBlogsToDelete(resolved);
  };

  const handleDeleted = (deletedIds: string[]) => {
    const deletedSet = new Set(deletedIds);

    setPageResult((prevState) => {
      if (!prevState) return prevState;

      const items = prevState.items.filter((id) => !deletedSet.has(id));
      const totalElements = Math.max(0, prevState.totalElements - deletedIds.length);
      const totalPages = prevState.size > 0 ? Math.ceil(totalElements / prevState.size) : 0;

      return {
        ...prevState,
        items,
        totalElements,
        totalPages,
        hasNext: prevState.page + 1 < totalPages,
      };
    });

    setSelectedIds((prev) => prev.filter((id) => !deletedSet.has(id)));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-foreground font-serif text-2xl font-bold tracking-tight sm:text-3xl">
            Posts &amp; Articles
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Create, organize, and publish Ruqyah guides and Islamic wellness articles (
            {pageResult?.totalElements ?? 0}{" "}
            {pageResult?.totalElements === 1 ? "article" : "articles"}).
          </p>
        </div>

        <Link
          href="/dashboard/blogs/new"
          className="bg-secondary text-secondary-foreground inline-flex items-center justify-center gap-2 self-start rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Create Article</span>
        </Link>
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

      {/* Filter Bar Card */}
      <div className="bg-card border-border space-y-4 rounded-xl border p-4 shadow-sm">
        {/* Status Tabs */}
        <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b pb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {STATUS_TABS.map((tab) => {
              const isActive = activeStatus === tab.value;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => handleStatusChange(tab.value)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {selectedIds.length > 0 && (
            <div className="bg-destructive/10 text-destructive flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium">
              <span>{selectedIds.length} selected</span>
              <button
                type="button"
                onClick={handleOpenBulkDelete}
                className="ml-1 inline-flex items-center gap-1 underline hover:opacity-80"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete selected
              </button>
            </div>
          )}
        </div>

        {/* Search & Category Select */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by article title, excerpt, or URL slug..."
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

          <div className="relative sm:w-60">
            <Filter className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <select
              value={selectedCategoryId}
              onChange={(e) => handleCategoryChange(e.target.value)}
              aria-label="Filter by category"
              className="border-border bg-background text-foreground focus:ring-primary w-full appearance-none rounded-lg border py-2 pr-8 pl-9 text-sm focus:ring-2 focus:outline-none"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="bg-card border-border flex items-center justify-center rounded-xl border p-12 shadow-sm">
          <Loader2 className="text-primary h-6 w-6 animate-spin" />
        </div>
      ) : blogIds.length > 0 ? (
        <>
          {/* Desktop Table */}
          <div className="bg-card border-border hidden overflow-hidden rounded-xl border shadow-sm md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-border bg-muted/40 text-muted-foreground border-b text-xs tracking-wider uppercase">
                    <th className="w-10 py-3.5 pr-2 pl-5">
                      <button
                        type="button"
                        onClick={toggleSelectAll}
                        aria-label="Select all visible posts"
                        className="text-muted-foreground hover:text-primary flex items-center transition-colors"
                      >
                        {allVisibleSelected ? (
                          <CheckSquare className="text-primary h-4 w-4" />
                        ) : (
                          <Square className="h-4 w-4" />
                        )}
                      </button>
                    </th>
                    <th className="px-4 py-3.5 font-medium">Article</th>
                    <th className="px-4 py-3.5 font-medium">Category</th>
                    <th className="px-4 py-3.5 font-medium">Status</th>
                    <th className="px-4 py-3.5 font-medium">Date</th>
                    <th className="px-5 py-3.5 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-border divide-y text-sm">
                  {blogIds.map((blogId) => (
                    <BlogTableRow
                      key={blogId}
                      blogId={blogId}
                      selected={selectedIds.includes(blogId)}
                      onToggleSelect={toggleSelectOne}
                      onRequestDelete={(blog) => setBlogsToDelete([blog])}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card List */}
          <div className="space-y-3 md:hidden">
            {blogIds.map((blogId) => (
              <BlogMobileCard
                key={blogId}
                blogId={blogId}
                onRequestDelete={(blog) => setBlogsToDelete([blog])}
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
          <BookOpen className="text-muted-foreground mx-auto mb-2 h-8 w-8 opacity-60" />
          <p className="text-foreground text-sm font-medium">
            {debouncedSearch || activeStatus || selectedCategoryId
              ? "No articles match your filters"
              : "No articles created yet"}
          </p>
          <p className="text-muted-foreground mt-1 text-xs">
            {debouncedSearch || activeStatus || selectedCategoryId
              ? "Try clearing your search query or switching filters."
              : "Click Create Article to write your first post."}
          </p>
        </div>
      )}

      <BlogDeleteModal
        open={blogsToDelete.length > 0}
        blogs={blogsToDelete}
        onClose={() => setBlogsToDelete([])}
        onDeleted={handleDeleted}
      />
    </div>
  );
}
