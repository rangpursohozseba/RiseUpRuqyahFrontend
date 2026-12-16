"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import { Blog } from "@/features/blog/type";
import { blogCache, blogRepository } from "@/features/blog/repository";
import { Category } from "@/features/category/type";
import { categoryApi } from "@/features/category/api";
import { categoryRepository } from "@/features/category/repository";
import BlogEditor from "@/components/dashboard/blogs/edit/BlogEditor";

interface BlogEditorLoaderProps {
  params: Promise<{ blogid: string }>;
}

export default function BlogEditorLoader({ params }: BlogEditorLoaderProps) {
  const { blogid } = use(params);
  const isNew = blogid === "new";

  const [blog, setBlog] = useState<Blog | null>(() =>
    isNew ? null : (blogCache.get(blogid) ?? null)
  );
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(() => !isNew && !blogCache.get(blogid));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      setError(null);
      try {
        const [loadedBlog, categoryPage] = await Promise.all([
          isNew ? Promise.resolve(null) : blogRepository.getById(blogid),
          categoryApi.getPage(0, 100),
        ]);

        const loadedCategories = await Promise.all(
          categoryPage.items.map((id) => categoryRepository.getById(id))
        );

        if (!active) return;

        setBlog(loadedBlog);
        setCategories(loadedCategories);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load article");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [blogid, isNew]);

  if (loading) {
    return (
      <div className="bg-card border-border text-muted-foreground flex items-center justify-center gap-2.5 rounded-xl border p-12 text-sm shadow-sm">
        <Loader2 className="text-primary h-5 w-5 animate-spin" />
        <span>Loading article...</span>
      </div>
    );
  }

  if (error || (!isNew && !blog)) {
    return (
      <div className="bg-card border-border space-y-4 rounded-xl border p-8 text-center shadow-sm">
        <AlertCircle className="text-destructive mx-auto h-8 w-8" />
        <div className="space-y-1">
          <h2 className="text-foreground font-serif text-lg font-bold">
            {error ?? "Article not found"}
          </h2>
          <p className="text-muted-foreground text-xs">
            The article may have been deleted or the URL is invalid.
          </p>
        </div>
        <Link
          href="/dashboard/blogs"
          className="border-border bg-background text-foreground hover:bg-muted inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Articles</span>
        </Link>
      </div>
    );
  }

  return <BlogEditor initialBlog={blog} categories={categories} />;
}
