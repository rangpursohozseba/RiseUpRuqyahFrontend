"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, FolderOpen, Loader2, X } from "lucide-react";
import { Category } from "@/features/category/type";
import { categoryRepository } from "@/features/category/repository";

interface CategoryDeleteModalProps {
  open: boolean;
  category: Category | null;
  onClose: () => void;
  onDeleted: (categoryId: string) => void;
}

export default function CategoryDeleteModal({
  open,
  category,
  onClose,
  onDeleted,
}: CategoryDeleteModalProps) {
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

  if (!open || !category) return null;

  const handleConfirmDelete = async () => {
    if (deleting) return;
    setDeleting(true);
    setError(null);

    try {
      await categoryRepository.delete(category.id);
      onClose();
      onDeleted(category.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete category");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-delete-title"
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
            <h2 id="category-delete-title" className="text-foreground font-serif text-lg font-bold">
              Delete Category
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

          {/* Target Category Preview */}
          <div className="border-border bg-muted/40 flex items-center gap-3 rounded-xl border p-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
              style={{ backgroundColor: category.color }}
            >
              <FolderOpen className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-foreground truncate font-serif text-sm font-bold">
                {category.name}
              </p>
              <p className="text-muted-foreground truncate font-mono text-xs">
                /blog/category/{category.slug}
              </p>
            </div>
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed">
            Are you sure you want to delete{" "}
            <span className="text-foreground font-semibold">&ldquo;{category.name}&rdquo;</span>?
            This action cannot be undone, and articles under this pillar will lose their category
            assignment.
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
            <span>{deleting ? "Deleting..." : "Delete Category"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
