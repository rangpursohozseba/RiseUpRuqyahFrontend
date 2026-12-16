"use client";

import { useCallback, useEffect, useState } from "react";
import { Blog, BlogStatus } from "@/features/blog/type";
import { blogCache, blogRepository } from "@/features/blog/repository";
import { Category } from "@/features/category/type";
import { categoryCache, categoryRepository } from "@/features/category/repository";

export function useBlogItem(blogId: string) {
  const [blog, setBlog] = useState<Blog | undefined>(() => blogCache.get(blogId));
  const [category, setCategory] = useState<Category | undefined>(() =>
    blog?.categoryId ? categoryCache.get(blog.categoryId) : undefined
  );
  const [loading, setLoading] = useState(!blog);
  const [busy, setBusy] = useState(false);

  const fetchBlog = useCallback(async () => {
    setLoading((prev) => (blogCache.get(blogId) ? false : prev));
    try {
      const data = await blogRepository.getById(blogId);
      setBlog(data);
      if (data.categoryId) {
        const cat = await categoryRepository.getById(data.categoryId);
        setCategory(cat);
      } else {
        setCategory(undefined);
      }
    } finally {
      setLoading(false);
    }
  }, [blogId]);

  useEffect(() => {
    fetchBlog();
  }, [fetchBlog]);

  const cycleStatus = async () => {
    if (!blog || busy) return;
    setBusy(true);
    const nextStatus: BlogStatus =
      blog.status === "PUBLISHED" ? "DRAFT" : blog.status === "DRAFT" ? "PUBLISHED" : "DRAFT";

    try {
      const updated = await blogRepository.updateStatus(blog.id, nextStatus);
      setBlog(updated);
    } finally {
      setBusy(false);
    }
  };

  const toggleFeatured = async () => {
    if (!blog || busy) return;
    setBusy(true);
    try {
      const updated = await blogRepository.toggleFeatured(blog.id, !blog.featured);
      setBlog(updated);
    } finally {
      setBusy(false);
    }
  };

  return {
    blog,
    category,
    loading,
    busy,
    cycleStatus,
    toggleFeatured,
  };
}
