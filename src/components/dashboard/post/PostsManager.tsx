"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
  ExternalLink,
  Calendar,
  BookOpen,
  CheckSquare,
  Square,
} from "lucide-react";

type PostStatus = "Published" | "Draft" | "Scheduled";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: "Ruqyah Guides" | "Quran & Sunnah" | "Spiritual Wellness" | "Prophetic Medicine";
  status: PostStatus;
  views: number;
  readTime: string;
  updatedAt: string;
  featured?: boolean;
}

const INITIAL_POSTS: BlogPost[] = [
  {
    id: "1001",
    title: "Complete Morning & Evening Adhkar for Daily Protection",
    slug: "morning-evening-adhkar-daily-protection",
    category: "Ruqyah Guides",
    status: "Published",
    views: 8420,
    readTime: "7 min",
    updatedAt: "Dec 14, 2026",
    featured: true,
  },
  {
    id: "1002",
    title: "Understanding Authentic Self-Ruqyah According to the Sunnah",
    slug: "authentic-self-ruqyah-sunnah",
    category: "Quran & Sunnah",
    status: "Published",
    views: 6190,
    readTime: "9 min",
    updatedAt: "Dec 11, 2026",
    featured: true,
  },
  {
    id: "1003",
    title: "Healing the Heart: Tranquility Through Surah Al-Fatihah",
    slug: "tranquility-through-surah-al-fatihah",
    category: "Spiritual Wellness",
    status: "Scheduled",
    views: 0,
    readTime: "6 min",
    updatedAt: "Dec 18, 2026",
  },
  {
    id: "1004",
    title: "Prophetic Remedies: Black Seed, Honey, and Zamzam in Practice",
    slug: "prophetic-remedies-black-seed-honey-zamzam",
    category: "Prophetic Medicine",
    status: "Draft",
    views: 0,
    readTime: "8 min",
    updatedAt: "Dec 09, 2026",
  },
  {
    id: "1005",
    title: "Protecting Your Home: Reciting Surah Al-Baqarah",
    slug: "protecting-home-surah-al-baqarah",
    category: "Ruqyah Guides",
    status: "Published",
    views: 4930,
    readTime: "5 min",
    updatedAt: "Dec 04, 2026",
  },
];

const STATUS_TABS: Array<"All" | PostStatus> = ["All", "Published", "Draft", "Scheduled"];

const CATEGORIES = [
  "All Categories",
  "Ruqyah Guides",
  "Quran & Sunnah",
  "Spiritual Wellness",
  "Prophetic Medicine",
];

export default function PostsManager() {
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_POSTS);
  const [activeStatus, setActiveStatus] = useState<"All" | PostStatus>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const statusCounts = useMemo(() => {
    return {
      All: posts.length,
      Published: posts.filter((p) => p.status === "Published").length,
      Draft: posts.filter((p) => p.status === "Draft").length,
      Scheduled: posts.filter((p) => p.status === "Scheduled").length,
    };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesStatus = activeStatus === "All" || post.status === activeStatus;
      const matchesCategory =
        selectedCategory === "All Categories" || post.category === selectedCategory;
      const matchesQuery =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.slug.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesStatus && matchesCategory && matchesQuery;
    });
  }, [posts, activeStatus, selectedCategory, searchQuery]);

  const allVisibleSelected =
    filteredPosts.length > 0 && filteredPosts.every((post) => selectedIds.includes(post.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !filteredPosts.some((p) => p.id === id)));
    } else {
      const visibleIds = filteredPosts.map((p) => p.id);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDelete = (idsToDelete: string[]) => {
    setPosts((prev) => prev.filter((post) => !idsToDelete.includes(post.id)));
    setSelectedIds((prev) => prev.filter((id) => !idsToDelete.includes(id)));
  };

  const getStatusBadge = (status: PostStatus) => {
    switch (status) {
      case "Published":
        return "bg-primary/15 text-primary border-primary/20";
      case "Scheduled":
        return "bg-accent/25 text-accent-foreground border-accent/40";
      case "Draft":
        return "bg-muted text-muted-foreground border-border";
    }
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
            Create, organize, and publish Ruqyah guides and Islamic wellness articles.
          </p>
        </div>

        <Link
          href="/src/app/(dashboard)/dashboard/blogs/new"
          className="bg-secondary text-secondary-foreground inline-flex items-center justify-center gap-2 self-start rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Create Article</span>
        </Link>
      </div>

      {/* Filter Bar Card */}
      <div className="bg-card border-border space-y-4 rounded-xl border p-4 shadow-sm">
        {/* Status Tabs */}
        <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b pb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {STATUS_TABS.map((tab) => {
              const isActive = activeStatus === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveStatus(tab)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`py-0.2 rounded-full px-1.5 text-xs ${
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {statusCounts[tab]}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedIds.length > 0 && (
            <div className="bg-destructive/10 text-destructive flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium">
              <span>{selectedIds.length} selected</span>
              <button
                type="button"
                onClick={() => handleDelete(selectedIds)}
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
              placeholder="Search by article title or URL slug..."
              className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-primary w-full rounded-lg border py-2 pr-3 pl-9 text-sm focus:ring-2 focus:outline-none"
            />
          </div>

          <div className="relative sm:w-56">
            <Filter className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="border-border bg-background text-foreground focus:ring-primary w-full appearance-none rounded-lg border py-2 pr-8 pl-9 text-sm focus:ring-2 focus:outline-none"
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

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
                <th className="px-4 py-3.5 font-medium">Views</th>
                <th className="px-4 py-3.5 font-medium">Date</th>
                <th className="px-5 py-3.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-border divide-y text-sm">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => {
                  const isSelected = selectedIds.includes(post.id);
                  return (
                    <tr
                      key={post.id}
                      className={`transition-colors ${
                        isSelected ? "bg-primary/5" : "hover:bg-muted/30"
                      }`}
                    >
                      <td className="py-4 pr-2 pl-5">
                        <button
                          type="button"
                          onClick={() => toggleSelectOne(post.id)}
                          aria-label={`Select ${post.title}`}
                          className="text-muted-foreground hover:text-primary flex items-center transition-colors"
                        >
                          {isSelected ? (
                            <CheckSquare className="text-primary h-4 w-4" />
                          ) : (
                            <Square className="h-4 w-4" />
                          )}
                        </button>
                      </td>

                      <td className="max-w-md px-4 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/dashboard/blogs/${post.id}`}
                              className="text-foreground hover:text-primary line-clamp-1 font-semibold transition-colors"
                            >
                              {post.title}
                            </Link>
                            {post.featured && (
                              <span className="bg-secondary/15 text-secondary shrink-0 rounded px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase">
                                Featured
                              </span>
                            )}
                          </div>
                          <span className="text-muted-foreground truncate font-mono text-xs">
                            /blog/{post.slug} · {post.readTime} read
                          </span>
                        </div>
                      </td>

                      <td className="text-muted-foreground px-4 py-4 whitespace-nowrap">
                        {post.category}
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(
                            post.status
                          )}`}
                        >
                          {post.status}
                        </span>
                      </td>

                      <td className="text-muted-foreground px-4 py-4 whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Eye className="h-3.5 w-3.5" />
                          <span>{post.views.toLocaleString()}</span>
                        </div>
                      </td>

                      <td className="text-muted-foreground px-4 py-4 whitespace-nowrap">
                        {post.updatedAt}
                      </td>

                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1">
                          {post.status === "Published" && (
                            <Link
                              href={`/blog/${post.slug}`}
                              target="_blank"
                              title="View live article"
                              className="text-muted-foreground hover:text-primary hover:bg-muted rounded-lg p-2 transition-colors"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                          )}
                          <Link
                            href={`/dashboard/blogs/${post.id}`}
                            title="Edit article"
                            className="text-muted-foreground hover:text-primary hover:bg-muted rounded-lg p-2 transition-colors"
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete([post.id])}
                            title="Delete article"
                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg p-2 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <BookOpen className="text-muted-foreground mx-auto mb-2 h-8 w-8 opacity-60" />
                    <p className="text-foreground text-sm font-medium">
                      No articles match your filters
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      Try clearing your search query or switching status tabs.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card List */}
      <div className="space-y-3 md:hidden">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-card border-border space-y-3 rounded-xl border p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(
                        post.status
                      )}`}
                    >
                      {post.status}
                    </span>
                    <span className="text-muted-foreground text-xs">{post.category}</span>
                  </div>
                  <Link
                    href={`/dashboard/blogs/${post.id}`}
                    className="text-foreground hover:text-primary block pt-1 text-base font-semibold transition-colors"
                  >
                    {post.title}
                  </Link>
                </div>
              </div>

              <div className="text-muted-foreground border-border flex items-center justify-between border-t pt-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {post.views.toLocaleString()}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.updatedAt}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <Link
                    href={`/dashboard/blogs/${post.id}`}
                    className="bg-primary/10 text-primary rounded-md px-2.5 py-1.5 font-medium"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete([post.id])}
                    className="text-destructive hover:bg-destructive/10 rounded-md p-1.5"
                    aria-label="Delete article"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-card border-border rounded-xl border p-8 text-center">
            <p className="text-foreground text-sm font-medium">No articles match your filters</p>
            <p className="text-muted-foreground mt-1 text-xs">
              Try clearing your search query or switching status tabs.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
