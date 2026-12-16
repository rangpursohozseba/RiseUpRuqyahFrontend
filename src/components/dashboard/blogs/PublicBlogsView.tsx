"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Search, BookOpen, X, ArrowLeft, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { PageResult } from "@/common/type";
import { blogApi } from "@/features/blog/api";
import { Category } from "@/features/category/type";
import { categoryApi } from "@/features/category/api";
import { categoryCache, categoryRepository } from "@/features/category/repository";
import PublicBlogCard from "@/components/dashboard/blogs/PublicBlogCard";

export default function PublicBlogsView() {
  const [pageResult, setPageResult] = useState<PageResult<string>>();
  const [featuredIds, setFeaturedIds] = useState<string[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [page, setPage] = useState(0);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const blogIds = pageResult?.items ?? [];
  const showFeaturedSpotlight =
    page === 0 && !selectedCategoryId && !debouncedSearch && featuredIds.length > 0;

  // Load ACTIVE categories for filter pills
  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const res = await categoryApi.getPage(0, 100, "ACTIVE");
        const loaded = await Promise.all(
          (res.items as Array<Category | string>).map((item) => {
            if (typeof item === "string") {
              return categoryRepository.getById(item);
            }
            categoryCache.set(item.id, item);
            return Promise.resolve(item);
          })
        );
        if (active) setCategories(loaded);
      } catch {
        // Non-blocking: keeps "All" pill visible
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // Load top featured published article
  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const featuredRes = await blogApi.getPage(0, 1, "PUBLISHED", null, true);
        if (active) setFeaturedIds(featuredRes.items);
      } catch {
        // Non-blocking
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(0);
      setDebouncedSearch(searchQuery.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchPublishedBlogs = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await blogApi.getPage(
        page,
        6,
        "PUBLISHED",
        selectedCategoryId || null,
        null,
        debouncedSearch || undefined
      );
      setPageResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load articles");
    } finally {
      setLoading(false);
    }
  }, [page, selectedCategoryId, debouncedSearch]);

  useEffect(() => {
    fetchPublishedBlogs();
  }, [fetchPublishedBlogs]);

  const handleSelectCategory = (categoryId: string) => {
    setPage(0);
    setSelectedCategoryId(categoryId);
  };

  const resetFilters = () => {
    setPage(0);
    setSelectedCategoryId("");
    setSearchQuery("");
    setDebouncedSearch("");
  };

  const gridBlogIds = showFeaturedSpotlight
    ? blogIds.filter((id) => id !== featuredIds[0])
    : blogIds;

  return (
    <div className="bg-background min-h-screen pb-12 sm:pb-16">
      {/* Dark Teal Mosque Hero Banner */}
      <section className="bg-primary relative isolate overflow-hidden">
        {/* Background Image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1601480305171-622556cbd0ea?w=1600&auto=format&fit=crop&q=80')",
          }}
        />

        {/* Overlay */}
        <div
          aria-hidden="true"
          className="from-primary/95 via-primary/85 to-primary/65 md:via-primary/80 absolute inset-0 -z-10 bg-linear-to-r md:to-transparent"
        />

        <div className="container mx-auto grid min-h-[220px] items-center px-4 py-12 sm:min-h-[280px] sm:px-6 sm:py-16 lg:min-h-[360px] lg:grid-cols-2 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center text-white md:mx-0 md:text-left">
            <h1 className="font-serif text-3xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Our Blog
            </h1>

            <p className="mt-3 text-base leading-relaxed text-white/95 sm:mt-5 sm:text-xl lg:text-2xl">
              <span className="font-semibold">জ্ঞান অর্জনের পথে, একসাথে</span>
            </p>
          </div>

          <div className="hidden lg:block" />
        </div>
      </section>

      {/* Main Content Container */}
      <div className="container mx-auto space-y-6 px-4 pt-6 sm:space-y-8 sm:px-6 sm:pt-8 lg:px-8">
        {/* Search Input + Category Filter Pills */}
        <div className="space-y-3.5 sm:space-y-4">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="border-border bg-card text-foreground placeholder:text-muted-foreground focus:ring-primary w-full rounded-xl border py-2.5 pr-10 pl-4 text-sm shadow-xs focus:ring-2 focus:outline-none sm:py-3"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3.5 -translate-y-1/2"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2" />
            )}
          </div>

          {/* Horizontal Scroll on Mobile, Wrapped Pills on Tablet/Desktop */}
          <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 md:flex-wrap md:overflow-visible">
            <button
              type="button"
              onClick={() => handleSelectCategory("")}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 ${
                selectedCategoryId === ""
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-muted border"
              }`}
            >
              All
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-muted border"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="border-destructive/30 bg-destructive/10 text-destructive flex flex-col justify-between gap-2 rounded-xl border px-4 py-3 text-sm sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={fetchPublishedBlogs}
              className="self-start text-xs font-semibold underline sm:self-auto"
            >
              Retry
            </button>
          </div>
        )}

        {/* Featured Article Card */}
        {showFeaturedSpotlight && (
          <section aria-label="Featured article">
            <PublicBlogCard blogId={featuredIds[0]} featuredLayout />
          </section>
        )}

        {/* Responsive Articles Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="text-primary h-7 w-7 animate-spin" />
          </div>
        ) : gridBlogIds.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gridBlogIds.map((blogId) => (
                <PublicBlogCard key={blogId} blogId={blogId} />
              ))}
            </div>

            {/* Responsive Pagination Bar */}
            {pageResult && pageResult.totalPages > 1 && (
              <nav
                aria-label="Blog pagination"
                className="flex flex-wrap items-center justify-center gap-1.5 pt-4 sm:gap-2"
              >
                {pageResult.hasPrevious && (
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    aria-label="Previous page"
                    className="text-muted-foreground hover:bg-muted hover:text-foreground flex h-8 w-8 items-center justify-center rounded-md transition-colors sm:h-9 sm:w-9"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                )}

                {Array.from({ length: pageResult.totalPages }, (_, idx) => {
                  const isCurrent = idx === pageResult.page;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPage(idx)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold transition-colors sm:h-9 sm:w-9 ${
                        isCurrent
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}

                {pageResult.hasNext && (
                  <button
                    type="button"
                    onClick={() => setPage((p) => p + 1)}
                    aria-label="Next page"
                    className="text-muted-foreground hover:bg-muted hover:text-foreground flex h-8 w-8 items-center justify-center rounded-md transition-colors sm:h-9 sm:w-9"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </nav>
            )}
          </>
        ) : (
          <div className="bg-card border-border rounded-2xl border p-8 text-center shadow-sm sm:p-12">
            <BookOpen className="text-muted-foreground mx-auto mb-3 h-9 w-9 opacity-60" />
            <h3 className="text-foreground font-serif text-lg font-semibold">No articles found</h3>
            <p className="text-muted-foreground mx-auto mt-1 max-w-md text-xs leading-relaxed sm:text-sm">
              No published articles matched your search or selected category.
            </p>
            {(selectedCategoryId || debouncedSearch) && (
              <button
                type="button"
                onClick={resetFilters}
                className="bg-primary text-primary-foreground mt-4 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
