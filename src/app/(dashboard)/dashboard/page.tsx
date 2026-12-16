"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  BookOpen,
  CheckCircle2,
  FileEdit,
  FolderOpen,
  Star,
  Clock,
  ExternalLink,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";
import { Blog, BlogStatus } from "@/features/blog/type";
import { blogApi } from "@/features/blog/api";
import { blogRepository } from "@/features/blog/repository";
import { Category } from "@/features/category/type";
import { categoryApi } from "@/features/category/api";
import { categoryCache, categoryRepository } from "@/features/category/repository";

interface OverviewStats {
  totalBlogs: number;
  publishedBlogs: number;
  draftBlogs: number;
  activeCategories: number;
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getStatusBadge(status: BlogStatus): string {
  switch (status) {
    case "PUBLISHED":
      return "bg-primary/15 text-primary border-primary/20";
    case "ARCHIVED":
      return "bg-accent/25 text-accent-foreground border-accent/40";
    case "DRAFT":
      return "bg-muted text-muted-foreground border-border";
  }
}

function formatStatusLabel(status: BlogStatus): string {
  return status.charAt(0) + status.slice(1).toLowerCase();
}

export default function DashboardPage() {
  const [stats, setStats] = useState<OverviewStats>({
    totalBlogs: 0,
    publishedBlogs: 0,
    draftBlogs: 0,
    activeCategories: 0,
  });
  const [featuredBlogs, setFeaturedBlogs] = useState<Blog[]>([]);
  const [recentBlogs, setRecentBlogs] = useState<Blog[]>([]);
  const [categoryMap, setCategoryMap] = useState<Record<string, Category>>({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [allBlogsPage, publishedPage, draftPage, featuredPage, categoriesPage] =
        await Promise.all([
          blogApi.getPage(0, 8),
          blogApi.getPage(0, 1, "PUBLISHED"),
          blogApi.getPage(0, 1, "DRAFT"),
          blogApi.getPage(0, 4, "PUBLISHED", null, true),
          categoryApi.getPage(0, 100),
        ]);

      const uniqueBlogIds = Array.from(new Set([...allBlogsPage.items, ...featuredPage.items]));

      const [hydratedBlogs, hydratedCategories] = await Promise.all([
        Promise.all(uniqueBlogIds.map((id) => blogRepository.getById(id))),
        Promise.all(
          (categoriesPage.items as Array<Category | string>).map((item) => {
            if (typeof item === "string") {
              return categoryRepository.getById(item);
            }
            categoryCache.set(item.id, item);
            return Promise.resolve(item);
          })
        ),
      ]);

      const blogById = new Map(hydratedBlogs.map((b) => [b.id, b]));
      const catLookup: Record<string, Category> = {};
      let activeCount = 0;

      hydratedCategories.forEach((cat) => {
        catLookup[cat.id] = cat;
        if (cat.status === "ACTIVE") {
          activeCount += 1;
        }
      });

      setStats({
        totalBlogs: allBlogsPage.totalElements,
        publishedBlogs: publishedPage.totalElements,
        draftBlogs: draftPage.totalElements,
        activeCategories: activeCount,
      });

      setRecentBlogs(
        allBlogsPage.items.map((id) => blogById.get(id)).filter((b): b is Blog => Boolean(b))
      );

      setFeaturedBlogs(
        featuredPage.items.map((id) => blogById.get(id)).filter((b): b is Blog => Boolean(b))
      );

      setCategoryMap(catLookup);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard overview");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const filteredRecent = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return recentBlogs;

    return recentBlogs.filter((blog) => {
      const catName = blog.categoryId ? (categoryMap[blog.categoryId]?.name ?? "") : "";
      return (
        blog.title.toLowerCase().includes(query) ||
        blog.slug.toLowerCase().includes(query) ||
        catName.toLowerCase().includes(query)
      );
    });
  }, [recentBlogs, categoryMap, searchQuery]);

  const statCards = [
    {
      label: "Total Articles",
      value: stats.totalBlogs,
      subtitle: "All non-deleted posts",
      icon: BookOpen,
      accent: "bg-primary/10 text-primary",
    },
    {
      label: "Published",
      value: stats.publishedBlogs,
      subtitle: "Live on Rise Up Ruqyah",
      icon: CheckCircle2,
      accent: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    },
    {
      label: "Drafts",
      value: stats.draftBlogs,
      subtitle: "In progress & review",
      icon: FileEdit,
      accent: "bg-secondary/15 text-secondary",
    },
    {
      label: "Active Categories",
      value: stats.activeCategories,
      subtitle: "Visible topic pillars",
      icon: FolderOpen,
      accent: "bg-accent/25 text-accent-foreground",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-foreground font-serif text-2xl font-bold tracking-tight sm:text-3xl">
            Overview
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Monitor Rise Up Ruqyah publication status, featured guides, and recent activity.
          </p>
        </div>

        <Link
          href="/dashboard/blogs/new"
          className="bg-secondary text-secondary-foreground inline-flex items-center justify-center gap-2 self-start rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>New Article</span>
        </Link>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="border-destructive/30 bg-destructive/10 text-destructive flex items-center justify-between rounded-xl border px-4 py-3 text-sm">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => setError(null)}
            aria-label="Dismiss error"
            className="hover:opacity-75"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Status KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-card border-border flex flex-col justify-between rounded-xl border p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm font-medium">{card.label}</span>
                <span className={`rounded-lg p-2 ${card.accent}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-4">
                {loading ? (
                  <div className="bg-muted h-8 w-16 animate-pulse rounded" />
                ) : (
                  <p className="text-foreground text-2xl font-bold tracking-tight">
                    {card.value.toLocaleString()}
                  </p>
                )}
                <p className="text-muted-foreground mt-1 text-xs">{card.subtitle}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Featured Blogs */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="text-secondary h-4 w-4 fill-current" />
            <h2 className="text-foreground font-serif text-lg font-semibold">Featured Articles</h2>
          </div>
          <Link
            href="/dashboard/blogs"
            className="text-primary text-xs font-medium hover:underline"
          >
            Manage all articles
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="bg-card border-border h-32 animate-pulse rounded-xl border p-5 shadow-sm"
              />
            ))}
          </div>
        ) : featuredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {featuredBlogs.map((blog) => {
              const cat = blog.categoryId ? categoryMap[blog.categoryId] : undefined;
              return (
                <div
                  key={blog.id}
                  className="bg-card border-border flex flex-col justify-between gap-3 rounded-xl border p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {cat ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: cat.color }}
                          />
                          <span className="text-foreground">{cat.name}</span>
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-xs">Uncategorized</span>
                      )}

                      <span className="bg-secondary/15 text-secondary rounded px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase">
                        Featured
                      </span>
                    </div>

                    <Link
                      href={`/dashboard/blogs/${blog.id}`}
                      className="text-foreground hover:text-primary line-clamp-1 font-serif text-base font-bold transition-colors"
                    >
                      {blog.title}
                    </Link>

                    {blog.excerpt && (
                      <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">
                        {blog.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="border-border text-muted-foreground flex items-center justify-between border-t pt-3 text-xs">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {blog.readingTimeMin} min read ·{" "}
                      {formatDate(blog.publishedAt ?? blog.updatedAt)}
                    </span>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/blog/${blog.slug}`}
                        target="_blank"
                        aria-label={`View ${blog.title}`}
                        className="hover:text-primary inline-flex items-center gap-1"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/dashboard/blogs/${blog.id}`}
                        className="text-primary font-medium hover:underline"
                      >
                        Edit
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-card border-border rounded-xl border p-6 text-center text-xs shadow-sm">
            <p className="text-muted-foreground">
              No published featured articles yet. Pin an article from the editor or blog list to
              highlight it here.
            </p>
          </div>
        )}
      </section>

      {/* Recent Posts Table */}
      <section className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
        <div className="border-border flex flex-col justify-between gap-3 border-b px-6 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <h2 className="text-foreground font-serif text-lg font-semibold">Recent Articles</h2>
            <span className="bg-primary/10 text-primary rounded-full px-2.5 py-0.5 text-xs font-medium">
              {filteredRecent.length}
            </span>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter recent articles..."
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-primary w-full rounded-lg border py-1.5 pr-3 pl-9 text-sm focus:ring-2 focus:outline-none"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-10">
            <Loader2 className="text-primary h-5 w-5 animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-border bg-muted/40 text-muted-foreground border-b text-xs tracking-wider uppercase">
                  <th className="px-6 py-3 font-medium">Title</th>
                  <th className="px-6 py-3 font-medium">Category</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-border divide-y text-sm">
                {filteredRecent.length > 0 ? (
                  filteredRecent.map((blog) => {
                    const cat = blog.categoryId ? categoryMap[blog.categoryId] : undefined;
                    return (
                      <tr key={blog.id} className="hover:bg-muted/30 transition-colors">
                        <td className="max-w-md px-6 py-3.5">
                          <div className="flex items-center gap-2">
                            <span className="text-foreground line-clamp-1 font-medium">
                              {blog.title}
                            </span>
                            {blog.featured && (
                              <span className="bg-secondary/15 text-secondary shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase">
                                Featured
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-3.5 whitespace-nowrap">
                          {cat ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: cat.color }}
                              />
                              <span className="text-foreground">{cat.name}</span>
                            </span>
                          ) : (
                            <span className="text-muted-foreground text-xs">Uncategorized</span>
                          )}
                        </td>
                        <td className="px-6 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(
                              blog.status
                            )}`}
                          >
                            {formatStatusLabel(blog.status)}
                          </span>
                        </td>
                        <td className="text-muted-foreground px-6 py-3.5 text-xs whitespace-nowrap">
                          {formatDate(blog.publishedAt ?? blog.updatedAt)}
                        </td>
                        <td className="px-6 py-3.5 text-right whitespace-nowrap">
                          <Link
                            href={`/dashboard/blogs/${blog.id}`}
                            className="text-primary font-medium hover:underline"
                          >
                            Edit
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="text-muted-foreground px-6 py-8 text-center">
                      No matching articles found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
