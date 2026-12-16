import type { Metadata } from "next";
import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: {
    default: "Dashboard | Rise Up Ruqyah",
    template: "%s | Dashboard · Rise Up Ruqyah",
  },
  description:
    "Admin workspace for managing Rise Up Ruqyah articles, Ruqyah guides, audio resources, and platform settings.",
  icons: "/Rise.ico",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
