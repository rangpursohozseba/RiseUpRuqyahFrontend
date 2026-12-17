"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Users,
  BarChart3,
  Settings,
  Menu,
  X,
  Bell,
  LogOut,
} from "lucide-react";
import Image from "next/image";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Categories", href: "/dashboard/categories", icon: FolderOpen },
  { label: "Posts & Content", href: "/dashboard/blogs", icon: FileText },
  { label: "Audience", href: "/dashboard/audience", icon: Users },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

const BOTTOM_NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Categories", href: "/dashboard/categories", icon: FolderOpen },
  { label: "Posts", href: "/dashboard/blogs", icon: FileText },
];

function FilledNavIcon({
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

function SidebarNav({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarNavFallback() {
  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.label}
            href={item.href}
            className="text-muted-foreground flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium"
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function DashboardBottomNavContent({ onOpenMenu }: { onOpenMenu: () => void }) {
  const pathname = usePathname();
  const isMoreActive =
    pathname.startsWith("/dashboard/audience") ||
    pathname.startsWith("/dashboard/analytics") ||
    pathname.startsWith("/dashboard/settings");

  return (
    <div className="mx-auto grid h-16 max-w-lg grid-cols-4">
      {BOTTOM_NAV_ITEMS.map((item) => {
        const isActive =
          item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href);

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
            <FilledNavIcon icon={item.icon} active={isActive} />
            <span>{item.label}</span>
          </Link>
        );
      })}

      <button
        type="button"
        onClick={onOpenMenu}
        className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors ${
          isMoreActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        {isMoreActive && <span className="bg-primary absolute top-0 h-0.5 w-10 rounded-full" />}
        <Menu className="h-5 w-5" strokeWidth={2.4} />
        <span>More</span>
      </button>
    </div>
  );
}

function DashboardBottomNavFallback({ onOpenMenu }: { onOpenMenu: () => void }) {
  return (
    <div className="mx-auto grid h-16 max-w-lg grid-cols-4">
      {BOTTOM_NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-muted-foreground flex flex-col items-center justify-center gap-1 text-[11px] font-bold"
        >
          <FilledNavIcon icon={item.icon} active={false} />
          <span>{item.label}</span>
        </Link>
      ))}
      <button
        type="button"
        onClick={onOpenMenu}
        className="text-muted-foreground flex flex-col items-center justify-center gap-1 text-[11px] font-bold"
      >
        <Menu className="h-5 w-5" strokeWidth={2.4} />
        <span>More</span>
      </button>
    </div>
  );
}

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-background text-foreground flex h-dvh overflow-hidden">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`bg-card border-border fixed inset-y-0 left-0 z-50 flex h-full w-64 shrink-0 flex-col border-r transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-border flex h-16 shrink-0 items-center justify-between border-b px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Image
              src="/Rise.png"
              width={50}
              height={50}
              alt="Rise Up Ruqyah"
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
            />
            <div className="flex flex-col items-start justify-center">
              <span className="text-primary text-lg leading-tight font-bold sm:text-xl">
                Rise Up Ruqyah
              </span>
              <span className="text-secondary text-[11px] font-semibold sm:text-xs">
                Know · Heal · Live Better
              </span>
            </div>
          </Link>
          {/*<button*/}
          {/*  type="button"*/}
          {/*  onClick={() => setSidebarOpen(false)}*/}
          {/*  className="text-muted-foreground hover:bg-muted rounded-md p-1.5 lg:hidden"*/}
          {/*  aria-label="Close sidebar"*/}
          {/*>*/}
          {/*  <X className="h-5 w-5" />*/}
          {/*</button>*/}
        </div>

        <Suspense fallback={<SidebarNavFallback />}>
          <SidebarNav onNavigate={() => setSidebarOpen(false)} />
        </Suspense>

        <div className="border-border shrink-0 border-t p-4">
          <button
            type="button"
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="bg-background/95 border-border z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            {/*<button*/}
            {/*  type="button"*/}
            {/*  onClick={() => setSidebarOpen(true)}*/}
            {/*  className="border-border text-foreground hover:bg-muted rounded-md border p-2 lg:hidden"*/}
            {/*  aria-label="Open sidebar"*/}
            {/*>*/}
            {/*  <Menu className="h-5 w-5" />*/}
            {/*</button>*/}
            <Link href="/" className="md:hidden flex shrink-0 items-center gap-2.5">
              <Image
                src="/Rise.png"
                width={50}
                height={50}
                alt="Rise Up Ruqyah"
                className="h-10 w-10 object-contain sm:h-12 sm:w-12"
              />
              <div className="flex flex-col items-start justify-center">
                <span className="text-primary text-lg leading-tight font-bold sm:text-xl">
                  Rise Up Ruqyah
                </span>
                <span className="text-secondary text-[11px] font-semibold sm:text-xs">
                  Know · Heal · Live Better
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {/*<button*/}
            {/*  type="button"*/}
            {/*  className="border-border bg-card text-muted-foreground hover:text-foreground relative rounded-lg border p-2 transition-colors"*/}
            {/*  aria-label="Notifications"*/}
            {/*>*/}
            {/*  <Bell className="h-4 w-4" />*/}
            {/*  <span className="bg-secondary absolute top-1.5 right-1.5 h-2 w-2 rounded-full" />*/}
            {/*</button>*/}
            <div className="bg-primary text-primary-foreground flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold">
              AT
            </div>
          </div>
        </header>

        <main className="min-h-0 w-full flex-1 overflow-y-auto p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-8">
          {children}
        </main>
      </div>

      {/* Mobile & Tablet Bottom Navigation */}
      <nav
        aria-label="Dashboard mobile navigation"
        className="bg-background/95 border-border fixed inset-x-0 bottom-0 z-30 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden"
      >
        <Suspense fallback={<DashboardBottomNavFallback onOpenMenu={() => setSidebarOpen(true)} />}>
          <DashboardBottomNavContent onOpenMenu={() => setSidebarOpen(true)} />
        </Suspense>
      </nav>
    </div>
  );
}
