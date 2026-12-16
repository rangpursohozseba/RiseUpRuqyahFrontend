import type { Metadata } from "next";
import PostsManager from "@/components/dashboard/blogs/PostsManager";

export const metadata: Metadata = {
  title: "Posts",
};

export default function DashboardPostsPage() {
  return <PostsManager />;
}
