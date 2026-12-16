"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Eye,
  Trash2,
  ExternalLink,
  ImagePlus,
  Sparkles,
  CheckCircle2,
  Globe,
} from "lucide-react";
import ArticleTitleEditSection from "@/components/dashboard/post/edit/ArticleTitleEditSection";
import ArticleContentEditSection from "@/components/dashboard/post/edit/ArticleContentEditSection";
import ArticleSeoEditSection from "@/components/dashboard/post/edit/ArticleSeoEditSection";

type PostStatus = "Published" | "Draft" | "Scheduled";
type PostCategory =
  "Ruqyah Guides" | "Quran & Sunnah" | "Spiritual Wellness" | "Prophetic Medicine";

export interface PostFormData {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: PostCategory;
  status: PostStatus;
  featured: boolean;
  coverImage: string;
  arabicReference: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
}

const CATEGORIES: PostCategory[] = [
  "Ruqyah Guides",
  "Quran & Sunnah",
  "Spiritual Wellness",
  "Prophetic Medicine",
];

export default function PostEditor({ initialPost }: { initialPost: PostFormData }) {
  const router = useRouter();
  const [form, setForm] = useState<PostFormData>(initialPost);
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const updateField = <K extends keyof PostFormData>(key: K, value: PostFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const generateSlug = () => {
    const slugified = form.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
    updateField("slug", slugified);
  };

  const estimatedReadTime = Math.max(
    1,
    Math.ceil(form.content.trim().split(/\s+/).filter(Boolean).length / 200)
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedToast(false);

    // Wire to your backend API (e.g. PUT /api/v1/blogs/{form.id})
    await new Promise((resolve) => setTimeout(resolve, 400));

    setSaving(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleDelete = () => {
    router.push("/dashboard/posts");
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Action Bar */}
      <div className="border-border flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Link
            aria-label="Back to posts"
            className="border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg border p-2 transition-colors"
            href="/dashboard/posts"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-foreground font-serif text-xl font-bold tracking-tight sm:text-2xl">
                Edit Article
              </h1>
              <span className="bg-muted text-muted-foreground rounded px-2 py-0.5 font-mono text-xs">
                #{form.id}
              </span>
            </div>
            <p className="text-muted-foreground mt-0.5 text-xs">
              {estimatedReadTime} min read · Last edited today
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {savedToast && (
            <span className="text-primary bg-primary/10 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Changes saved
            </span>
          )}

          {form.status === "Published" && (
            <Link
              className="border-border bg-card text-foreground hover:bg-muted inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors"
              href={`/blog/${form.slug}`}
              target="_blank"
            >
              <ExternalLink className="h-4 w-4" />
              <span>View Live</span>
            </Link>
          )}

          <button
            type="submit"
            disabled={saving}
            className="bg-secondary text-secondary-foreground inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Left Column: Primary Content (2/3 width on desktop) */}
        <div className="space-y-6 lg:col-span-2">
          {/* Title, Slug & Excerpt */}
          <ArticleTitleEditSection
            title={form.title}
            slug={form.slug}
            excerpt={form.excerpt}
            onChange={function (data: { title: string; slug: string; excerpt: string }): void {
              throw new Error("Function not implemented.");
            }}
          />
          {/* SEO Settings */}
          <ArticleSeoEditSection
            seoTitle={form.seoTitle}
            seoDescription={form.seoDescription}
            onChange={(updated) => setForm((prev) => ({ ...prev, ...updated }))}
          />
          {/* Content Body Editor */}
          <ArticleContentEditSection
            content={form.content}
            arabicReference={form.arabicReference}
            onChange={(content) => updateField("content", content)}
          />
        </div>

        {/* Right Column: Publishing & Media Sidebar (1/3 width on desktop) */}
        <div className="space-y-6">
          {/* Publishing Card */}
          <div className="bg-card border-border space-y-4 rounded-xl border p-5 shadow-sm">
            <h2 className="text-foreground font-serif text-base font-semibold">Publishing</h2>

            <div>
              <label
                htmlFor="post-status"
                className="text-muted-foreground mb-1.5 block text-xs font-semibold tracking-wider uppercase"
              >
                Status
              </label>
              <select
                id="post-status"
                value={form.status}
                onChange={(e) => updateField("status", e.target.value as PostStatus)}
                className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
              >
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
                <option value="Scheduled">Scheduled</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="post-category"
                className="text-muted-foreground mb-1.5 block text-xs font-semibold tracking-wider uppercase"
              >
                Category
              </label>
              <select
                id="post-category"
                value={form.category}
                onChange={(e) => updateField("category", e.target.value as PostCategory)}
                className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <label className="border-border flex cursor-pointer items-center justify-between border-t pt-2">
              <div>
                <span className="text-foreground block text-sm font-medium">Featured Article</span>
                <span className="text-muted-foreground text-xs">Pin to homepage highlights</span>
              </div>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => updateField("featured", e.target.checked)}
                className="accent-primary h-4 w-4 rounded"
              />
            </label>
          </div>

          {/* Cover Image Card */}
          <div className="bg-card border-border space-y-3 rounded-xl border p-5 shadow-sm">
            <h2 className="text-foreground font-serif text-base font-semibold">Cover Image</h2>

            {form.coverImage ? (
              <div className="border-border bg-muted relative aspect-video overflow-hidden rounded-lg border">
                <img
                  src={form.coverImage}
                  alt="Cover preview"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => updateField("coverImage", "")}
                  className="bg-background/90 text-destructive absolute top-2 right-2 rounded-md px-2.5 py-1 text-xs font-medium shadow"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="border-border bg-muted/20 space-y-2 rounded-lg border-2 border-dashed p-6 text-center">
                <ImagePlus className="text-muted-foreground mx-auto h-7 w-7" />
                <p className="text-muted-foreground text-xs">
                  Paste an image URL below or upload to your media CDN
                </p>
              </div>
            )}

            <input
              type="url"
              value={form.coverImage}
              onChange={(e) => updateField("coverImage", e.target.value)}
              placeholder="https://cdn.smaht.top/..."
              className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3 py-2 font-mono text-xs focus:ring-2 focus:outline-none"
            />
          </div>

          {/* Danger Zone */}
          <div className="bg-card border-destructive/30 space-y-3 rounded-xl border p-5">
            <h2 className="text-destructive text-sm font-semibold">Danger Zone</h2>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Permanently remove this article and its public URL from Rise Up Ruqyah.
            </p>
            <button
              type="button"
              onClick={handleDelete}
              className="border-destructive/40 text-destructive hover:bg-destructive hover:text-destructive-foreground inline-flex w-full items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete Article</span>
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
