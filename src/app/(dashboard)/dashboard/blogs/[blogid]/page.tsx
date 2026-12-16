import { Suspense } from "react";
import type { Metadata } from "next";
import { Loader2 } from "lucide-react";
import BlogEditorLoader from "@/components/dashboard/blogs/edit/BlogEditorLoader";

interface PageProps {
  params: Promise<{ blogid: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { blogid } = await params;

  return {
    title: blogid === "new" ? "New Article | Rise Up Ruqyah" : "Edit Article | Rise Up Ruqyah",
  };
}

export default function EditBlogPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="bg-card border-border text-muted-foreground flex items-center gap-2.5 rounded-xl border p-8 text-sm">
          <Loader2 className="text-primary h-4 w-4 animate-spin" />
          <span>Loading article editor...</span>
        </div>
      }
    >
      <BlogEditorLoader params={params} />
    </Suspense>
  );
}
