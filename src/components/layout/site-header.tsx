"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarCheck, LayoutDashboard, Menu, X } from "lucide-react";
import Image from "next/image";
// import AccountAvatar from "@/components/account/AccountAvatar";
// import useAccount from "@/features/account/hook";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blogs" },
  { label: "Ruqyah", href: "/ruqyah" },
  { label: "Hijama", href: "/hijama" },
  { label: "Contact", href: "/contact" },
];

function DesktopNavLinks() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center justify-center gap-6 md:flex lg:gap-8">
      {navigation.map((item) => {
        const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`text-sm font-semibold transition-colors lg:text-base ${
              isActive ? "text-secondary" : "text-primary hover:text-secondary"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopNavFallback() {
  return (
    <nav className="hidden items-center justify-center gap-6 md:flex lg:gap-8">
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-primary hover:text-secondary text-sm font-semibold transition-colors lg:text-base"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // const { currentAccount } = useAccount();
  return (
    <header className="bg-background/95 border-border sticky top-0 z-50 w-full border-b backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        {/* Brand Logo & Tagline */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/Rise.png"
            width={50}
            height={50}
            alt="Rise Up Ruqyah"
            className="h-10 w-10 object-contain sm:h-12 sm:w-12"
          />
          <div className="flex flex-col items-start justify-center">
            <span className="text-primary text-base leading-tight font-bold sm:text-xl">
              Rise Up Ruqyah
            </span>
            <span className="text-secondary text-[10px] font-semibold sm:text-xs">
              Know · Heal · Live Better
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <Suspense fallback={<DesktopNavFallback />}>
          <DesktopNavLinks />
        </Suspense>

        {/* Header CTAs */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/*{currentAccount && (currentAccount.role === "ADMIN" && currentAccount.role === "AUTHOR") && (*/}
            <Link
              href="/dashboard"
              className="border-border bg-card hover:bg-muted text-primary hidden items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors lg:inline-flex"
            >
              <LayoutDashboard className="text-secondary h-4 w-4" />
              <span>Dashboard</span>
            </Link>
          {/*// )}*/}

          {/* Attractive Appointment CTA */}
          <Link
            href="/"
            className="group from-primary via-primary shadow-primary/25 hover:shadow-primary/35 ring-secondary/35 hover:ring-secondary/60 relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-r to-[#124657] py-1.5 pr-4 pl-2 text-xs font-bold text-white shadow-md ring-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:py-2 sm:pr-5 sm:pl-2.5 sm:text-sm"
          >
            {/* Subtle hover sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />

            <span className="bg-secondary flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white shadow-xs transition-transform duration-200 group-hover:scale-105 sm:h-8 sm:w-8">
              <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>

            <span className="tracking-tight">
              <span className="sm:hidden">Appointment</span>
              <span className="hidden sm:inline">Book Appointment</span>
            </span>

            <ArrowRight className="hidden h-4 w-4 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5 sm:inline" />
          </Link>
          {/*<AccountAvatar />*/}

          {/* Mobile Menu Toggle Button */}
          {/*<button*/}
          {/*  type="button"*/}
          {/*  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}*/}
          {/*  aria-expanded={mobileMenuOpen}*/}
          {/*  aria-label="Toggle navigation menu"*/}
          {/*  className="text-primary hover:bg-muted rounded-lg p-2 transition-colors md:hidden"*/}
          {/*>*/}
          {/*  {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}*/}
          {/*</button>*/}
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="border-border bg-card space-y-3 border-t px-4 pt-3 pb-5 shadow-lg md:hidden">
          <nav className="flex flex-col space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-primary hover:bg-muted hover:text-secondary rounded-lg px-3 py-2.5 text-base font-semibold transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2 pt-2 sm:hidden">
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="border-border bg-background hover:bg-muted text-primary flex w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors"
            >
              <LayoutDashboard className="text-secondary h-4 w-4" />
              <span>Dashboard</span>
            </Link>

            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="from-primary flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r to-[#124657] px-5 py-3 text-sm font-bold text-white shadow-md transition-colors"
            >
              <CalendarCheck className="text-secondary h-4 w-4" />
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
