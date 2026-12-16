"use client";

import React, { useEffect, useState } from "react";
import { X, Sparkles, Check, Loader2 } from "lucide-react";
import { categoryRepository, categoryCache } from "@/features/category/repository";
import { Category } from "@/features/category/type";

const BADGE_COLORS = [
  { label: "Primary Teal", value: "#1B6279" },
  { label: "Secondary Orange", value: "#F57E20" },
  { label: "Accent Gold", value: "#F1A64D" },
  { label: "Deep Maroon", value: "#653434" },
  { label: "Emerald", value: "#15803D" },
];

interface CategoryFormState {
  id?: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  visible: boolean;
}

const EMPTY_FORM: CategoryFormState = {
  name: "",
  slug: "",
  description: "",
  color: "#1B6279",
  visible: true,
};

interface CategoryCreateEditModalProps {
  open: boolean;
  category?: Category | null;
  categoryId?: string;
  onClose: () => void;
  onSaved: (category: Category, isEdit: boolean) => void;
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function CategoryCreateEditModal({
  open,
  category,
  categoryId,
  onClose,
  onSaved,
}: CategoryCreateEditModalProps) {
  const [form, setForm] = useState<CategoryFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    setError(null);
    const target = category ?? (categoryId ? categoryCache.get(categoryId) : undefined);

    if (target) {
      setForm({
        id: target.id,
        name: target.name,
        slug: target.slug,
        description: target.description || "",
        color: target.color || "#1B6279",
        visible: target.status === "ACTIVE",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [open, category, categoryId]);

  if (!open) return null;

  const handleNameChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      name: value,
      slug: prev.id ? prev.slug : generateSlug(value),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    setSaving(true);
    setError(null);

    try {
      if (form.id) {
        const updated = await categoryRepository.update(form.id, {
          name: form.name.trim(),
          description: form.description.trim(),
          slug: form.slug.trim(),
          color: form.color,
          status: form.visible ? "ACTIVE" : "HIDDEN",
        });
        onSaved(updated, true);
      } else {
        let created = await categoryRepository.create({
          name: form.name.trim(),
          description: form.description.trim(),
          slug: form.slug.trim(),
          color: form.color,
        });

        if (!form.visible && created.status !== "HIDDEN") {
          created = await categoryRepository.updateStatus(created.id, "HIDDEN");
        }

        onSaved(created, false);
      }

      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save category");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="bg-card border-border w-full max-w-lg overflow-hidden rounded-2xl border shadow-xl">
        <div className="border-border flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-foreground font-serif text-lg font-bold">
            {form.id ? "Edit Category" : "Create Category"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
            className="text-muted-foreground hover:bg-muted rounded-lg p-1.5 disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4 p-6">
          {error && (
            <div className="border-destructive/30 bg-destructive/10 text-destructive rounded-lg border px-3 py-2 text-xs">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="cat-name"
              className="text-foreground mb-1.5 block text-xs font-semibold tracking-wider uppercase"
            >
              Category Name
            </label>
            <input
              id="cat-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Ruqyah Guides"
              className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="cat-slug"
                className="text-muted-foreground text-xs font-semibold tracking-wider uppercase"
              >
                URL Slug
              </label>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    slug: generateSlug(prev.name),
                  }))
                }
                className="text-primary inline-flex items-center gap-1 text-xs font-medium hover:underline"
              >
                <Sparkles className="h-3 w-3" />
                Generate from name
              </button>
            </div>
            <div className="border-border bg-muted/40 focus-within:ring-primary flex items-center overflow-hidden rounded-lg border focus-within:ring-2">
              <span className="text-muted-foreground border-border border-r px-3 py-2 font-mono text-xs select-none">
                /category/
              </span>
              <input
                id="cat-slug"
                type="text"
                required
                value={form.slug}
                onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
                className="bg-background text-foreground flex-1 px-3 py-2 font-mono text-sm focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cat-desc"
              className="text-foreground mb-1.5 block text-xs font-semibold tracking-wider uppercase"
            >
              Description
            </label>
            <textarea
              id="cat-desc"
              rows={3}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Short description shown on the category archive header..."
              className="border-border bg-background text-foreground focus:ring-primary w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div>
              <span className="text-foreground mb-1.5 block text-xs font-semibold tracking-wider uppercase">
                Badge Color
              </span>
              <div className="flex items-center gap-2">
                {BADGE_COLORS.map((swatch) => {
                  const active = form.color === swatch.value;
                  return (
                    <button
                      key={swatch.value}
                      type="button"
                      title={swatch.label}
                      onClick={() => setForm((prev) => ({ ...prev, color: swatch.value }))}
                      className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform ${
                        active
                          ? "ring-primary scale-110 border-white ring-2 ring-offset-2"
                          : "border-border"
                      }`}
                      style={{ backgroundColor: swatch.value }}
                    >
                      {active && <Check className="h-3.5 w-3.5 text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 pt-4">
              <input
                type="checkbox"
                checked={form.visible}
                onChange={(e) => setForm((prev) => ({ ...prev, visible: e.target.checked }))}
                className="accent-primary h-4 w-4 rounded"
              />
              <span className="text-foreground text-sm font-medium">Show in public navigation</span>
            </label>
          </div>

          <div className="border-border flex items-center justify-end gap-2.5 border-t pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="border-border bg-background text-foreground hover:bg-muted rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-secondary text-secondary-foreground inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{form.id ? "Save Changes" : "Create Category"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
