"use client";

import React from "react";
import Link from "next/link";
import { Pencil, Trash2, ExternalLink, CheckSquare, Square, Star } from "lucide-react";
import { Blog, BlogStatus } from "@/features/blog/type";
import { useBlogItem } from "@/features/blog/useBlogItem";

interface BlogTableRowProps {
  blogId: string;
  selected: boolean;
  onToggleSelect: (blogId: string) => void;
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

function formatStatusLabel(status: BlogStatus): string {
  return status.charAt(0) + status.slice(1).toLowerCase();
}

export default function BlogTableRow({
  blogId,
  selected,
  onToggleSelect,
  onRequestDelete,
}: BlogTableRowProps) {
  const { blog, category, loading, busy, cycleStatus, toggleFeatured } = useBlogItem(blogId);

  if (loading || !blog) {
    return (
      <tr className="animate-pulse">
        <td className="py-4 pr-2 pl-5">
          <div className="bg-muted h-4 w-4 rounded" />
        </td>
        <td className="px-4 py-4">
          <div className="space-y-2">
            <div className="bg-muted h-4 w-64 rounded" />
            <div className="bg-muted h-3 w-40 rounded" />
          </div>
        </td>
        <td className="px-4 py-4">
          <div className="bg-muted h-5 w-24 rounded-full" />
        </td>
        <td className="px-4 py-4">
          <div className="bg-muted h-5 w-20 rounded-full" />
        </td>
        <td className="px-4 py-4">
          <div className="bg-muted h-4 w-24 rounded" />
        </td>
        <td className="px-5 py-4 text-right">
          <div className="bg-muted ml-auto h-6 w-20 rounded" />
        </td>
      </tr>
    );
  }

  return (
    <tr className={`transition-colors ${selected ? "bg-primary/5" : "hover:bg-muted/30"}`}>
      <td className="py-4 pr-2 pl-5">
        <button
          type="button"
          onClick={() => onToggleSelect(blog.id)}
          aria-label={`Select ${blog.title}`}
          className="text-muted-foreground hover:text-primary flex items-center transition-colors"
        >
          {selected ? (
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
              href={`/dashboard/blogs/${blog.id}`}
              className="text-foreground hover:text-primary line-clamp-1 font-semibold transition-colors"
            >
              {blog.title}
            </Link>
            <button
              type="button"
              disabled={busy}
              onClick={toggleFeatured}
              title={blog.featured ? "Remove from featured" : "Mark as featured"}
              className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase transition-colors disabled:opacity-50 ${
                blog.featured
                  ? "bg-secondary/15 text-secondary"
                  : "text-muted-foreground/60 hover:bg-muted hover:text-foreground"
              }`}
            >
              {blog.featured ? "Featured" : <Star className="h-3 w-3" />}
            </button>
          </div>
          <span className="text-muted-foreground truncate font-mono text-xs">
            /blog/{blog.slug} · {blog.readingTimeMin} min read
          </span>
        </div>
      </td>

      <td className="px-4 py-4 whitespace-nowrap">
        {category ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: category.color }}
            />
            <span className="text-foreground">{category.name}</span>
          </span>
        ) : (
          <span className="text-muted-foreground text-xs">Uncategorized</span>
        )}
      </td>

      <td className="px-4 py-4 whitespace-nowrap">
        <button
          type="button"
          disabled={busy}
          onClick={cycleStatus}
          title="Click to toggle Published / Draft"
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-opacity hover:opacity-80 disabled:opacity-50 ${getStatusBadge(
            blog.status
          )}`}
        >
          {formatStatusLabel(blog.status)}
        </button>
      </td>

      <td className="text-muted-foreground px-4 py-4 text-xs whitespace-nowrap">
        {formatDate(blog.publishedAt ?? blog.updatedAt)}
      </td>

      <td className="px-5 py-4 text-right whitespace-nowrap">
        <div className="inline-flex items-center justify-end gap-1">
          {blog.status === "PUBLISHED" && (
            <Link
              href={`/blog/${blog.slug}`}
              target="_blank"
              title="View live article"
              className="text-muted-foreground hover:text-primary hover:bg-muted rounded-lg p-2 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
            </Link>
          )}
          <Link
            href={`/dashboard/blogs/${blog.id}`}
            title="Edit article"
            className="text-muted-foreground hover:text-primary hover:bg-muted rounded-lg p-2 transition-colors"
          >
            <Pencil className="h-4 w-4" />
          </Link>
          <button
            type="button"
            disabled={busy}
            onClick={() => onRequestDelete(blog)}
            title="Delete article"
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg p-2 transition-colors disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}
