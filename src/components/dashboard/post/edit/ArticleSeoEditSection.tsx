"use client";

import React from "react";
import { Globe } from "lucide-react";

interface ArticleSeoEditSectionProps {
  seoTitle: string;
  seoDescription: string;
  onChange: (data: { seoTitle: string; seoDescription: string }) => void;
}

export default function ArticleSeoEditSection({
  seoTitle,
  seoDescription,
  onChange,
}: ArticleSeoEditSectionProps) {
  const handleFieldChange = (field: "seoTitle" | "seoDescription", value: string) => {
    onChange({
      seoTitle,
      seoDescription,
      [field]: value,
    });
  };

  return (
    <div className="bg-card border-border space-y-4 rounded-xl border p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-2">
        <Globe className="text-primary h-4 w-4" />
        <h2 className="text-foreground text-sm font-semibold">Search Engine Optimization (SEO)</h2>
      </div>

      <div>
        <div className="mb-1 flex justify-between text-xs">
          <label htmlFor="seo-title" className="text-foreground font-medium">
            Meta Title
          </label>
          <span
            className={
              seoTitle.length > 60 ? "text-destructive font-medium" : "text-muted-foreground"
            }
          >
            {seoTitle.length}/60
          </span>
        </div>
        <input
          id="seo-title"
          type="text"
          value={seoTitle}
          onChange={(e) => handleFieldChange("seoTitle", e.target.value)}
          placeholder="Recommended: 50–60 characters"
          className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3.5 py-2 text-sm focus:ring-2 focus:outline-none"
        />
      </div>

      <div>
        <div className="mb-1 flex justify-between text-xs">
          <label htmlFor="seo-desc" className="text-foreground font-medium">
            Meta Description
          </label>
          <span
            className={
              seoDescription.length > 160 ? "text-destructive font-medium" : "text-muted-foreground"
            }
          >
            {seoDescription.length}/160
          </span>
        </div>
        <textarea
          id="seo-desc"
          rows={2}
          value={seoDescription}
          onChange={(e) => handleFieldChange("seoDescription", e.target.value)}
          placeholder="Recommended: 140–160 characters"
          className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3.5 py-2 text-sm focus:ring-2 focus:outline-none"
        />
      </div>
    </div>
  );
}
