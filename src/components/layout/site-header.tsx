"use client";

import Link from "next/link";
import {useState} from "react";
import {ArrowRight, Menu, X} from "lucide-react";
import Image from "next/image";

const navigation = [
    {label: "Home", href: "/"},
    {label: "Blog", href: "/blog"},
    {label: "Contact", href: "/contact"},
];

export default function SiteHeader() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    return (
        <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b border-border">
            <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center gap-4">
                {/* Brand Logo & Tagline */}
                <Link href="/" className="flex items-center gap-2.5 shrink-0">
                    <Image
                        src="/Rise.png"
                        width={50}
                        height={50}
                        alt="Rise Up Ruqyah"
                        className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                    />
                    <div className="flex flex-col justify-center items-start">
            <span className="text-primary text-lg sm:text-xl font-bold leading-tight">
              Rise Up Ruqyah
            </span>
                        <span className="text-secondary font-semibold text-[11px] sm:text-xs">
              Know · Heal · Live Better
            </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex justify-center items-center gap-6 lg:gap-8">
                    {navigation.map((item, index) => (
                        <Link
                            key={index}
                            href={item.href}
                            className="text-primary hover:text-secondary font-semibold text-sm lg:text-base transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Desktop CTA & Mobile Hamburger */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <Link
                        href="/articles"
                        className="hidden sm:inline-flex justify-center items-center gap-2 py-2.5 px-5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-sm transition-colors"
                    >
                        Explore Articles
                    </Link>

                    {/* Mobile Menu Toggle Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-expanded={mobileMenuOpen}
                        aria-label="Toggle navigation menu"
                        className="md:hidden p-2 rounded-lg text-primary hover:bg-muted transition-colors"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Drawer */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-border bg-card px-4 pt-3 pb-5 space-y-3 shadow-lg">
                    <nav className="flex flex-col space-y-1">
                        {navigation.map((item, index) => (
                            <Link
                                key={index}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-3 py-2.5 rounded-lg text-primary hover:bg-muted hover:text-secondary font-semibold text-base transition-colors"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Mobile-only CTA button (shows on screens < 640px where header CTA hides) */}
                    <div className="pt-2 sm:hidden">
                        <Link
                            href="/articles"
                            onClick={() => setMobileMenuOpen(false)}
                            className="w-full flex justify-center items-center py-3 px-5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-colors"
                        >
                            Explore Articles
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
