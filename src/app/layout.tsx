import type { Metadata } from "next";
import { Amiri, Inter, Playfair_Display } from "next/font/google";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

const playfairDisplay = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-serif",
    display: "swap",
});

const amiri = Amiri({
    subsets: ["arabic", "latin"],
    weight: ["400", "700"],
    variable: "--font-arabic",
    display: "swap",
});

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
        <html
            lang="en"
            className={`${inter.variable} ${playfairDisplay.variable} ${amiri.variable}`}
        >
        <body className="min-h-screen flex flex-col bg-background text-foreground font-serif antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        </body>
        </html>
    );
}