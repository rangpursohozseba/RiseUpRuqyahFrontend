"use client";

import React, { useEffect, useState } from "react";

import {
  Eye,
  PenLine,
} from "lucide-react";
import TipTapEditorBody, {
  ARTICLE_CONTENT_STYLES,
} from "@/components/dashboard/post/edit/TipTapEditorBody";

interface ArticleContentEditSectionProps {
  content: string;
  arabicReference?: string;
  onChange: (htmlContent: string) => void;
}


export default function ArticleContentEditSection({
  content,
  arabicReference,
  onChange,
}: ArticleContentEditSectionProps) {
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="bg-card border-border flex h-[34rem] flex-col overflow-hidden rounded-xl border shadow-sm">
      <div className="border-border bg-muted/30 flex shrink-0 items-center justify-between border-b px-5 py-3">
        <span className="text-foreground text-sm font-semibold">Article Content</span>
        <div className="border-border bg-background inline-flex rounded-lg border p-0.5">
          <button
            type="button"
            onClick={() => setActiveTab("write")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              activeTab === "write"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <PenLine className="h-3 w-3" />
            Editor
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              activeTab === "preview"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Eye className="h-3 w-3" />
            Preview
          </button>
        </div>
      </div>

      {activeTab === "write" ? (
        mounted ? (
          <TipTapEditorBody content={content} onChange={onChange} />
        ) : (
          <div className="bg-background text-muted-foreground flex-1 p-5 text-sm">
            Loading editor...
          </div>
        )
      ) : (
        <div className="bg-background flex-1 space-y-5 overflow-y-auto p-6">
          {arabicReference && (
            <blockquote
              dir="rtl"
              className="bg-primary/5 border-primary font-arabic text-primary rounded-xl border-r-4 p-4 text-right text-2xl leading-loose"
            >
              {arabicReference}
            </blockquote>
          )}

          {content && content !== "<p></p>" ? (
            <div className={ARTICLE_CONTENT_STYLES} dangerouslySetInnerHTML={{ __html: content }} />
          ) : (
            <p className="text-muted-foreground text-sm italic">Nothing to preview yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
