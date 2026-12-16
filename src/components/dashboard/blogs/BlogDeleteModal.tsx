"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, FileText, Loader2, X } from "lucide-react";
import { Blog } from "@/features/blog/type";
import { blogRepository } from "@/features/blog/repository";

interface BlogDeleteModalProps {
  open: boolean;
  blogs: Blog[];
  onClose: () => void;
  onDeleted: (deletedIds: string[]) => void;
}

export default function BlogDeleteModal({ open, blogs, onClose, onDeleted }: BlogDeleteModalProps) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !deleting) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, deleting, onClose]);

  if (!open || blogs.length === 0) return null;

  const isBulk = blogs.length > 1;
  const singleBlog = blogs[0];

  const handleConfirmDelete = async () => {
    if (deleting) return;
    setDeleting(true);
    setError(null);

    try {
      await Promise.all(blogs.map((b) => blogRepository.delete(b.id)));
      const deletedIds = blogs.map((b) => b.id);
      onClose();
      onDeleted(deletedIds);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : `Failed to delete ${isBulk ? "articles" : "article"}`
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-delete-title"
      onClick={() => {
        if (!deleting) onClose();
      }}
    >
      <div
        className="bg-card border-border w-full max-w-md overflow-hidden rounded-2xl border shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-border flex items-center justify-between border-b px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="bg-destructive/10 text-destructive flex h-8 w-8 items-center justify-center rounded-lg">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <h2 id="blog-delete-title" className="text-foreground font-serif text-lg font-bold">
              {isBulk ? `Delete ${blogs.length} Articles` : "Delete Article"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            aria-label="Close modal"
            className="text-muted-foreground hover:bg-muted rounded-lg p-1.5 transition-colors disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-6">
          {error && (
            <div className="border-destructive/30 bg-destructive/10 text-destructive rounded-lg border px-3 py-2 text-xs">
              {error}
            </div>
          )}

          {!isBulk ? (
            <div className="border-border bg-muted/40 flex items-center gap-3 rounded-xl border p-3">
              <span className="bg-primary/10 text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                <FileText className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-foreground truncate font-serif text-sm font-bold">
                  {singleBlog.title}
                </p>
                <p className="text-muted-foreground truncate font-mono text-xs">
                  /blog/{singleBlog.slug}
                </p>
              </div>
            </div>
          ) : (
            <div className="border-border bg-muted/40 max-h-36 space-y-1.5 overflow-y-auto rounded-xl border p-3">
              {blogs.map((b) => (
                <p key={b.id} className="text-foreground truncate text-xs font-medium">
                  · {b.title}
                </p>
              ))}
            </div>
          )}

          <p className="text-muted-foreground text-sm leading-relaxed">
            {isBulk ? (
              <>
                Are you sure you want to delete these{" "}
                <span className="text-foreground font-semibold">{blogs.length} articles</span>? This
                action cannot be undone and will remove them from the site.
              </>
            ) : (
              <>
                Are you sure you want to delete{" "}
                <span className="text-foreground font-semibold">
                  &ldquo;{singleBlog.title}&rdquo;
                </span>
                ? This action cannot be undone and will remove the article from the site.
              </>
            )}
          </p>
        </div>

        {/* Footer */}
        <div className="border-border flex items-center justify-end gap-2.5 border-t px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="border-border bg-background text-foreground hover:bg-muted rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmDelete}
            disabled={deleting}
            className="bg-destructive text-destructive-foreground inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            <span>
              {deleting ? "Deleting..." : isBulk ? `Delete (${blogs.length})` : "Delete Article"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
