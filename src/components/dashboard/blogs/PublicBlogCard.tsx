"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { useBlogItem } from "@/features/blog/useBlogItem";

interface PublicBlogCardProps {
  blogId: string;
  featuredLayout?: boolean;
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PublicBlogCard({ blogId, featuredLayout = false }: PublicBlogCardProps) {
  const { blog, category, loading } = useBlogItem(blogId);

  if (loading || !blog) {
    return (
      <div
        className={`bg-card border-border animate-pulse overflow-hidden rounded-2xl border shadow-sm ${
          featuredLayout ? "grid grid-cols-1 md:grid-cols-12" : "flex flex-col"
        }`}
      >
        <div
          className={`bg-muted ${
            featuredLayout
              ? "aspect-[16/10] md:col-span-6 md:aspect-auto md:min-h-[250px]"
              : "aspect-[16/10]"
          }`}
        />
        <div className={`space-y-3 p-5 sm:p-6 ${featuredLayout ? "md:col-span-6" : ""}`}>
          <div className="bg-muted h-5 w-20 rounded-full" />
          <div className="bg-muted h-6 w-4/5 rounded" />
          <div className="bg-muted h-4 w-full rounded" />
          <div className="bg-muted h-4 w-2/3 rounded" />
        </div>
      </div>
    );
  }

  if (featuredLayout) {
    return (
      <article className="group bg-card border-border grid grid-cols-1 overflow-hidden rounded-2xl border shadow-sm transition-shadow hover:shadow-md md:grid-cols-12">
        {/* Left Cover Image */}
        <Link
          href={`/blogs/${blog.slug}`}
          className="bg-muted relative block aspect-[16/10] overflow-hidden md:col-span-6 md:aspect-auto md:min-h-[260px]"
        >
          {blog.coverImageUrl ? (
            <img
              src={blog.coverImageUrl}
              alt={blog.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="from-primary/20 via-primary/10 to-secondary/15 flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-6 text-center">
              <BookOpen className="text-primary/70 mb-2 h-9 w-9" />
              <span className="text-primary font-serif text-sm font-semibold">Rise Up Ruqyah</span>
            </div>
          )}

          {/* Mobile Featured Badge Overlay */}
          <span className="bg-secondary text-secondary-foreground absolute top-3 left-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold shadow-sm md:hidden">
            Featured
          </span>
        </Link>

        {/* Right Content */}
        <div className="flex flex-col justify-center space-y-3.5 p-5 sm:p-7 md:col-span-6">
          <div className="hidden items-center gap-2 md:flex">
            <span className="bg-secondary/15 text-secondary inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold">
              Featured
            </span>
            {category && (
              <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs font-medium">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
              </span>
            )}
          </div>

          <h2 className="text-foreground group-hover:text-primary font-serif text-xl font-bold tracking-tight transition-colors sm:text-2xl">
            <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
          </h2>

          {blog.excerpt && (
            <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
              {blog.excerpt}
            </p>
          )}

          <div className="text-muted-foreground flex flex-wrap items-center gap-3 pt-1 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(blog.publishedAt ?? blog.createdAt)}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {blog.readingTimeMin} min read
            </span>
          </div>

          <div className="pt-1">
            <Link
              href={`/blogs/${blog.slug}`}
              className="text-primary inline-flex items-center gap-1.5 text-xs font-semibold transition-transform group-hover:translate-x-0.5 sm:text-sm"
            >
              <span>Read More</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-card border-border flex flex-col overflow-hidden rounded-2xl border shadow-sm transition-shadow hover:shadow-md">
      {/* Top Cover Image */}
      <Link
        href={`/blogs/${blog.slug}`}
        className="bg-muted relative block aspect-[16/10] overflow-hidden"
      >
        {blog.coverImageUrl ? (
          <img
            src={blog.coverImageUrl}
            alt={blog.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="from-primary/15 via-accent/15 to-secondary/15 flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-6 text-center">
            <BookOpen className="text-primary/65 mb-1.5 h-8 w-8" />
            <span className="text-primary/80 font-serif text-xs font-semibold">Rise Up Ruqyah</span>
          </div>
        )}

        {category && (
          <span className="bg-primary/90 text-primary-foreground absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-xs">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: category.color }}
            />
            {category.name}
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between space-y-3 p-5">
        <div className="space-y-2">
          <h3 className="text-foreground group-hover:text-primary line-clamp-2 font-serif text-lg font-bold tracking-tight transition-colors">
            <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
          </h3>

          {blog.excerpt && (
            <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed sm:text-sm">
              {blog.excerpt}
            </p>
          )}
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="text-muted-foreground flex items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(blog.publishedAt ?? blog.createdAt)}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {blog.readingTimeMin} min read
            </span>
          </div>

          <Link
            href={`/blogs/${blog.slug}`}
            className="text-primary inline-flex items-center gap-1.5 text-xs font-semibold transition-transform group-hover:translate-x-0.5"
          >
            <span>Read More</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
