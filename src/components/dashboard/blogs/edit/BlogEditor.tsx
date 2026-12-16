"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Trash2,
  ExternalLink,
  ImagePlus,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Tag,
  X,
} from "lucide-react";
import { Blog, BlogStatus } from "@/features/blog/type";
import { blogRepository } from "@/features/blog/repository";
import { Category } from "@/features/category/type";
import ArticleTitleEditSection from "@/components/dashboard/post/edit/ArticleTitleEditSection";
import ArticleContentEditSection from "@/components/dashboard/post/edit/ArticleContentEditSection";
import ArticleSeoEditSection from "@/components/dashboard/post/edit/ArticleSeoEditSection";
import BlogDeleteModal from "@/components/dashboard/blogs/BlogDeleteModal";

interface BlogEditorProps {
  initialBlog: Blog | null;
  categories: Category[];
}

interface BlogFormState {
  categoryId: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  featured: boolean;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  status: BlogStatus;
}

const STATUS_OPTIONS: Array<{ label: string; value: BlogStatus }> = [
  { label: "Draft", value: "DRAFT" },
  { label: "Published", value: "PUBLISHED" },
  { label: "Archived", value: "ARCHIVED" },
];

function buildInitialState(blog: Blog | null): BlogFormState {
  return {
    categoryId: blog?.categoryId ?? "",
    title: blog?.title ?? "",
    slug: blog?.slug ?? "",
    excerpt: blog?.excerpt ?? "",
    content: blog?.content ?? "<p></p>",
    coverImageUrl: blog?.coverImageUrl ?? "",
    featured: blog?.featured ?? false,
    metaTitle: blog?.metaTitle ?? "",
    metaDescription: blog?.metaDescription ?? "",
    metaKeywords: blog?.metaKeywords ?? [],
    status: blog?.status ?? "DRAFT",
  };
}

function estimateReadingTime(htmlContent: string): number {
  const plainText = htmlContent.replace(/<[^>]*>/g, " ").trim();
  if (!plainText) return 1;
  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export default function BlogEditor({ initialBlog, categories }: BlogEditorProps) {
  const router = useRouter();
  const [blog, setBlog] = useState<Blog | null>(initialBlog);
  const [form, setForm] = useState<BlogFormState>(() => buildInitialState(initialBlog));
  const [keywordInput, setKeywordInput] = useState("");

  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const isNew = blog === null;

  const updateField = <K extends keyof BlogFormState>(key: K, value: BlogFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const estimatedReadTime = useMemo(() => estimateReadingTime(form.content), [form.content]);

  const lastEditedLabel = useMemo(() => {
    if (!blog?.updatedAt) return "Not saved yet";
    return new Date(blog.updatedAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }, [blog?.updatedAt]);

  const handleAddKeyword = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned) return;
    if (!form.metaKeywords.includes(cleaned)) {
      updateField("metaKeywords", [...form.metaKeywords, cleaned]);
    }
    setKeywordInput("");
  };

  const handleKeywordKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddKeyword(keywordInput);
    } else if (e.key === "Backspace" && !keywordInput && form.metaKeywords.length > 0) {
      updateField("metaKeywords", form.metaKeywords.slice(0, -1));
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    updateField(
      "metaKeywords",
      form.metaKeywords.filter((k) => k !== keyword)
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const trimmedTitle = form.title.trim();
    const trimmedSlug = form.slug.trim();

    if (!trimmedTitle) {
      setError("Article title is required.");
      return;
    }
    if (!trimmedSlug) {
      setError("Article slug is required.");
      return;
    }

    setSaving(true);
    setSavedToast(false);
    setError(null);

    const payload = {
      categoryId: form.categoryId ? form.categoryId : null,
      title: trimmedTitle,
      slug: trimmedSlug,
      excerpt: form.excerpt.trim(),
      content: form.content,
      coverImageUrl: form.coverImageUrl.trim() ? form.coverImageUrl.trim() : null,
      readingTimeMin: estimatedReadTime,
      featured: form.featured,
      metaTitle: form.metaTitle.trim(),
      metaDescription: form.metaDescription.trim(),
      metaKeywords: form.metaKeywords,
      status: form.status,
    };

    try {
      if (isNew) {
        const created = await blogRepository.create(payload);
        setBlog(created);
        router.replace(`/dashboard/blogs/${created.id}`);
      } else {
        const updated = await blogRepository.update(blog.id, payload);
        setBlog(updated);
      }

      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save article");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSave} className="space-y-6">
        {/* Top Action Bar */}
        <div className="border-border flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Link
              aria-label="Back to articles"
              className="border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg border p-2 transition-colors"
              href="/dashboard/blogs"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-foreground font-serif text-xl font-bold tracking-tight sm:text-2xl">
                  {isNew ? "New Article" : "Edit Article"}
                </h1>
                {!isNew && (
                  <span className="bg-muted text-muted-foreground rounded px-2 py-0.5 font-mono text-xs">
                    {blog.id.slice(0, 8)}
                  </span>
                )}
              </div>
              <p className="text-muted-foreground mt-0.5 text-xs">
                {estimatedReadTime} min read · {isNew ? "Draft" : `Last updated ${lastEditedLabel}`}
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

            {!isNew && form.status === "PUBLISHED" && form.slug && (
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
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              <span>{saving ? "Saving..." : isNew ? "Create Article" : "Save Changes"}</span>
            </button>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="border-destructive/30 bg-destructive/10 text-destructive flex items-center justify-between rounded-xl border px-4 py-3 text-sm">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => setError(null)}
              aria-label="Dismiss error"
              className="hover:opacity-75"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Column: Primary Content (2/3 width on desktop) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Title, Slug & Excerpt */}
            <ArticleTitleEditSection
              title={form.title}
              slug={form.slug}
              excerpt={form.excerpt}
              onChange={(updated) => setForm((prev) => ({ ...prev, ...updated }))}
            />

            {/* Content Body Editor */}
            <ArticleContentEditSection
              content={form.content}
              onChange={(content) => updateField("content", content)}
            />

            {/* SEO Settings */}
            <ArticleSeoEditSection
              seoTitle={form.metaTitle}
              seoDescription={form.metaDescription}
              onChange={(updated) =>
                setForm((prev) => ({
                  ...prev,
                  ...(updated.seoTitle !== undefined ? { metaTitle: updated.seoTitle } : {}),
                  ...(updated.seoDescription !== undefined
                    ? { metaDescription: updated.seoDescription }
                    : {}),
                }))
              }
            />

            {/* Meta Keywords */}
            <div className="bg-card border-border space-y-3 rounded-xl border p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="blog-meta-keywords"
                  className="text-foreground flex items-center gap-1.5 font-serif text-base font-semibold"
                >
                  <Tag className="text-primary h-4 w-4" />
                  <span>Meta Keywords</span>
                </label>
                <span className="text-muted-foreground text-xs">Press Enter or comma to add</span>
              </div>

              <div className="border-border bg-background focus-within:ring-primary flex flex-wrap items-center gap-1.5 rounded-lg border px-3 py-2 focus-within:ring-2">
                {form.metaKeywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="bg-primary/10 text-primary inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium"
                  >
                    <span>{keyword}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveKeyword(keyword)}
                      aria-label={`Remove ${keyword}`}
                      className="hover:opacity-75"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                <input
                  id="blog-meta-keywords"
                  type="text"
                  value={keywordInput}
                  onChange={(e) => setKeywordInput(e.target.value)}
                  onKeyDown={handleKeywordKeyDown}
                  onBlur={() => handleAddKeyword(keywordInput)}
                  placeholder={
                    form.metaKeywords.length === 0
                      ? "self ruqyah, daily adhkar, quranic healing..."
                      : "Add keyword..."
                  }
                  className="text-foreground placeholder:text-muted-foreground min-w-[140px] flex-1 bg-transparent text-xs focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Publishing & Media Sidebar (1/3 width on desktop) */}
          <div className="space-y-6">
            {/* Publishing Card */}
            <div className="bg-card border-border space-y-4 rounded-xl border p-5 shadow-sm">
              <h2 className="text-foreground font-serif text-base font-semibold">Publishing</h2>

              <div>
                <label
                  htmlFor="blog-status"
                  className="text-muted-foreground mb-1.5 block text-xs font-semibold tracking-wider uppercase"
                >
                  Status
                </label>
                <select
                  id="blog-status"
                  value={form.status}
                  onChange={(e) => updateField("status", e.target.value as BlogStatus)}
                  className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="blog-category"
                  className="text-muted-foreground mb-1.5 block text-xs font-semibold tracking-wider uppercase"
                >
                  Category
                </label>
                <select
                  id="blog-category"
                  value={form.categoryId}
                  onChange={(e) => updateField("categoryId", e.target.value)}
                  className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
                >
                  <option value="">Uncategorized</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <label className="border-border flex cursor-pointer items-center justify-between border-t pt-3">
                <div>
                  <span className="text-foreground block text-sm font-medium">
                    Featured Article
                  </span>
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

              {form.coverImageUrl ? (
                <div className="border-border bg-muted relative aspect-video overflow-hidden rounded-lg border">
                  <img
                    src={form.coverImageUrl}
                    alt="Cover preview"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => updateField("coverImageUrl", "")}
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
                value={form.coverImageUrl}
                onChange={(e) => updateField("coverImageUrl", e.target.value)}
                placeholder="https://cdn.smaht.top/..."
                className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3 py-2 font-mono text-xs focus:ring-2 focus:outline-none"
              />
            </div>

            {/* Danger Zone (only when editing an existing article) */}
            {!isNew && (
              <div className="bg-card border-destructive/30 space-y-3 rounded-xl border p-5">
                <h2 className="text-destructive text-sm font-semibold">Danger Zone</h2>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Remove this article and its public URL from Rise Up Ruqyah.
                </p>
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(true)}
                  className="border-destructive/40 text-destructive hover:bg-destructive hover:text-destructive-foreground inline-flex w-full items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete Article</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </form>

      {!isNew && (
        <BlogDeleteModal
          open={deleteModalOpen}
          blogs={[blog]}
          onClose={() => setDeleteModalOpen(false)}
          onDeleted={() => router.push("/dashboard/blogs")}
        />
      )}
    </>
  );
}
