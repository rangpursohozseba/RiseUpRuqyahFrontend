import type { Metadata } from "next";
import PublicBlogsView from "@/components/dashboard/blogs/PublicBlogsView";

export const metadata: Metadata = {
  title: "Our Blog | Rise Up Ruqyah",
  description:
    "জ্ঞান অর্জনের পথে, একসাথে — Authentic Ruqyah guides, daily Adhkar, and spiritual wellness articles.",
};

export default function BlogsPage() {
  return <PublicBlogsView />;
}
