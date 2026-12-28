"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Mail, LayoutDashboard, Sparkles, Droplets } from "lucide-react";

const BOTTOM_NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Blog", href: "/blogs", icon: BookOpen },
  { label: "Ruqyah", href: "/ruqyah", icon: Sparkles },
  { label: "Hijama", href: "/hijama", icon: Droplets },
  { label: "Contact", href: "/contact", icon: Mail },
  { label: "Admin", href: "/dashboard", icon: LayoutDashboard },
];

function NavIcon({
  icon: Icon,
  active,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { strokeWidth?: number }>;
  active: boolean;
}) {
  return (
    <Icon
      className="h-5 w-5"
      // fill="currentColor"
      // stroke="var(--background)"
      strokeWidth={active ? 1.8 : 2}
    />
  );
}

function BottomNavContent() {
  const pathname = usePathname();

  return (
    <div className="mx-auto grid h-16 max-w-md grid-cols-6">
      {BOTTOM_NAV_ITEMS.map((item) => {
        const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors ${
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {isActive && <span className="bg-primary absolute top-0 h-0.5 w-10 rounded-full" />}
            <NavIcon icon={item.icon} active={isActive} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

function BottomNavFallback() {
  return (
    <div className="mx-auto grid h-16 max-w-md grid-cols-3">
      {BOTTOM_NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-muted-foreground flex flex-col items-center justify-center gap-1 text-[11px] font-bold"
        >
          <NavIcon icon={item.icon} active={false} />
          <span>{item.label}</span>
        </Link>
      ))}
    </div>
  );
}

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="bg-background/95 border-border fixed inset-x-0 bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden"
    >
      <Suspense fallback={<BottomNavFallback />}>
        <BottomNavContent />
      </Suspense>
    </nav>
  );
}
