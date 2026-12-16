"use client";

import React from "react";
import { Sparkles } from "lucide-react";

interface ArticleTitleEditSectionProps {
  title: string;
  slug: string;
  excerpt: string;
  onChange: (data: { title: string; slug: string; excerpt: string }) => void;
}

export default function ArticleTitleEditSection({
  title,
  slug,
  excerpt,
  onChange,
}: ArticleTitleEditSectionProps) {
  const handleFieldChange = (field: "title" | "slug" | "excerpt", value: string) => {
    onChange({
      title,
      slug,
      excerpt,
      [field]: value,
    });
  };

  const generateSlug = () => {
    const slugified = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

    handleFieldChange("slug", slugified);
  };

  return (
    <div className="bg-card border-border space-y-4 rounded-xl border p-5 shadow-sm sm:p-6">
      <div>
        <label htmlFor="post-title" className="text-foreground mb-1.5 block text-sm font-semibold">
          Article Title
        </label>
        <input
          id="post-title"
          type="text"
          required
          value={title}
          onChange={(e) => handleFieldChange("title", e.target.value)}
          placeholder="Enter article title..."
          className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3.5 py-2.5 font-serif text-lg font-semibold focus:ring-2 focus:outline-none"
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="post-slug"
            className="text-muted-foreground text-xs font-semibold tracking-wider uppercase"
          >
            URL Slug
          </label>
          <button
            type="button"
            onClick={generateSlug}
            className="text-primary inline-flex items-center gap-1 text-xs font-medium hover:underline"
          >
            <Sparkles className="h-3 w-3" />
            Generate from title
          </button>
        </div>
        <div className="border-border bg-muted/40 focus-within:ring-primary flex items-center overflow-hidden rounded-lg border focus-within:ring-2">
          <span className="text-muted-foreground border-border border-r px-3 py-2 font-mono text-xs select-none">
            /blog/
          </span>
          <input
            id="post-slug"
            type="text"
            required
            value={slug}
            onChange={(e) => handleFieldChange("slug", e.target.value)}
            className="bg-background text-foreground flex-1 px-3 py-2 font-mono text-sm focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="post-excerpt"
          className="text-foreground mb-1.5 block text-sm font-semibold"
        >
          Summary / Excerpt
        </label>
        <textarea
          id="post-excerpt"
          rows={3}
          value={excerpt}
          onChange={(e) => handleFieldChange("excerpt", e.target.value)}
          placeholder="Brief summary displayed on blog cards..."
          className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3.5 py-2.5 text-sm focus:ring-2 focus:outline-none"
        />
      </div>
    </div>
  );
}
