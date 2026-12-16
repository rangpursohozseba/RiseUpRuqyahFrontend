import type { Metadata } from "next";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";

export const metadata: Metadata = {
  title: {
    default: "Rise Up Ruqyah | Know · Heal · Live Better",
    template: "%s | Rise Up Ruqyah",
  },
  description:
    "Discover authentic Islamic knowledge, Ruqyah guidance and spiritual wellness through the Quran and Sunnah.",
  icons: "/Rise.ico",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <MobileBottomNav />
    </div>
  );
}
