"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FolderOpen, Eye, EyeOff, FileText, Pencil, Trash2 } from "lucide-react";
import { Category } from "@/features/category/type";
import { categoryRepository, categoryCache } from "@/features/category/repository";
import CategoryCreateEditModal from "@/components/dashboard/categories/CategoryCreateEditModal";
import CategoryDeleteModal from "@/components/dashboard/categories/CategoryDeleteModal";

interface CategoryCardProps {
  categoryId: string;
  onDeleted: (categoryId: string) => void;
}

function formatDate(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function CategoryCard({ categoryId, onDeleted }: CategoryCardProps) {
  const [category, setCategory] = useState<Category | undefined>(() =>
    categoryCache.get(categoryId)
  );
  const [loading, setLoading] = useState(!category);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const fetchCategory = useCallback(async () => {
    setLoading(true);
    try {
      const data = await categoryRepository.getById(categoryId);
      setCategory(data);
    } finally {
      setLoading(false);
    }
  }, [categoryId]);

  useEffect(() => {
    fetchCategory();
  }, [categoryId, fetchCategory]);

  const toggleVisibility = async () => {
    if (!category || busy) return;
    setBusy(true);
    const nextStatus = category.status === "ACTIVE" ? "HIDDEN" : "ACTIVE";
    try {
      const updated = await categoryRepository.updateStatus(category.id, nextStatus);
      setCategory(updated);
    } finally {
      setBusy(false);
    }
  };

  if (loading || !category) {
    return (
      <div className="bg-card border-border flex animate-pulse flex-col justify-between rounded-xl border p-5 shadow-sm">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="bg-muted h-10 w-10 rounded-lg" />
            <div className="space-y-2">
              <div className="bg-muted h-4 w-32 rounded" />
              <div className="bg-muted h-3 w-24 rounded" />
            </div>
          </div>
          <div className="bg-muted h-10 w-full rounded" />
        </div>
        <div className="border-border mt-5 flex items-center justify-between border-t pt-3.5">
          <div className="bg-muted h-3 w-28 rounded" />
          <div className="bg-muted h-6 w-14 rounded" />
        </div>
      </div>
    );
  }

  const isActive = category.status === "ACTIVE";

  return (
    <div className="bg-card border-border flex flex-col justify-between rounded-xl border p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
              style={{ backgroundColor: category.color }}
            >
              <FolderOpen className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-foreground font-serif text-lg font-bold">{category.name}</h2>
              <span className="text-muted-foreground font-mono text-xs">
                /blog/category/{category.slug}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={toggleVisibility}
            title={
              isActive
                ? "Visible on public site (click to hide)"
                : "Hidden from public site (click to show)"
            }
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors disabled:opacity-50 ${
              isActive
                ? "bg-primary/10 text-primary border-primary/20"
                : "bg-muted text-muted-foreground border-border"
            }`}
          >
            {isActive ? (
              <>
                <Eye className="h-3 w-3" />
                <span>Active</span>
              </>
            ) : (
              <>
                <EyeOff className="h-3 w-3" />
                <span>Hidden</span>
              </>
            )}
          </button>
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed">
          {category.description || "No description provided."}
        </p>
      </div>

      <div className="border-border mt-5 flex items-center justify-between border-t pt-3.5 text-xs">
        <div className="text-muted-foreground flex items-center gap-3">
          <Link
            href="/dashboard/posts"
            className="text-foreground hover:text-primary inline-flex items-center gap-1.5 font-medium transition-colors"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>View articles</span>
          </Link>
          <span>· Updated {formatDate(category.updatedAt)}</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={busy}
            onClick={() => setEditModalOpen(true)}
            title="Edit category"
            className="text-muted-foreground hover:bg-muted hover:text-primary rounded-lg p-1.5 transition-colors disabled:opacity-50"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => setDeleteModalOpen(true)}
            title="Delete category"
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-lg p-1.5 transition-colors disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <CategoryCreateEditModal
        category={category}
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        onSaved={(updatedCategory) => setCategory(updatedCategory)}
      />

      <CategoryDeleteModal
        category={category}
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onDeleted={onDeleted}
      />
    </div>
  );
}
