import type { Metadata } from "next";
import CategoriesManager from "@/components/dashboard/categories/CategoriesManager";

export const metadata: Metadata = {
  title: "Categories",
};

export default function DashboardCategoriesPage() {
  return <CategoriesManager />;
}
