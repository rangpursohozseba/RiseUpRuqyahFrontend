"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Clock, Trash2 } from "lucide-react";
import { Blog, BlogStatus } from "@/features/blog/type";
import { useBlogItem } from "@/features/blog/useBlogItem";

interface BlogMobileCardProps {
  blogId: string;
  onRequestDelete: (blog: Blog) => void;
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

export default function BlogMobileCard({ blogId, onRequestDelete }: BlogMobileCardProps) {
  const { blog, category, loading, busy, cycleStatus } = useBlogItem(blogId);

  if (loading || !blog) {
    return (
      <div className="bg-card border-border animate-pulse space-y-3 rounded-xl border p-4 shadow-sm">
        <div className="bg-muted h-5 w-28 rounded-full" />
        <div className="bg-muted h-5 w-3/4 rounded" />
        <div className="bg-muted h-4 w-full rounded" />
      </div>
    );
  }

  return (
    <div className="bg-card border-border space-y-3 rounded-xl border p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={cycleStatus}
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium disabled:opacity-50 ${getStatusBadge(
                blog.status
              )}`}
            >
              {blog.status.charAt(0) + blog.status.slice(1).toLowerCase()}
            </button>

            {category ? (
              <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
              </span>
            ) : (
              <span className="text-muted-foreground text-xs">Uncategorized</span>
            )}

            {blog.featured && (
              <span className="bg-secondary/15 text-secondary rounded px-1.5 py-0.5 text-[10px] font-bold uppercase">
                Featured
              </span>
            )}
          </div>

          <Link
            href={`/dashboard/blogs/${blog.id}`}
            className="text-foreground hover:text-primary block pt-1 text-base font-semibold transition-colors"
          >
            {blog.title}
          </Link>
        </div>
      </div>

      <div className="text-muted-foreground border-border flex items-center justify-between border-t pt-2 text-xs">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {blog.readingTimeMin} min
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(blog.publishedAt ?? blog.updatedAt)}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Link
            href={`/dashboard/blogs/${blog.id}`}
            className="bg-primary/10 text-primary rounded-md px-2.5 py-1.5 font-medium"
          >
            Edit
          </Link>
          <button
            type="button"
            disabled={busy}
            onClick={() => onRequestDelete(blog)}
            className="text-destructive hover:bg-destructive/10 rounded-md p-1.5 disabled:opacity-50"
            aria-label="Delete article"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
