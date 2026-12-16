"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Construction, LayoutDashboard, Sparkles } from "lucide-react";

export default function DashboardCatchAllPage() {
  const router = useRouter();

  return (
    <section className="bg-card border-border relative flex min-h-[calc(100vh-8rem)] items-center justify-center overflow-hidden rounded-2xl border px-5 py-14">
      {/* Decorative Background */}
      <div className="bg-primary/5 pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full blur-3xl" />
      <div className="bg-secondary/10 pointer-events-none absolute -right-32 -bottom-32 h-80 w-80 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-xl text-center">
        {/* Icon Badge */}
        <div className="border-accent/40 bg-background mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border shadow-md">
          <Construction size={38} className="text-secondary" strokeWidth={1.6} />
        </div>

        {/* Status Pill */}
        <div className="bg-accent/20 text-accent-foreground border-accent/30 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="text-secondary h-3.5 w-3.5" />
          <span>In Development</span>
        </div>

        {/* Heading & Copy */}
        <h1 className="text-primary mt-4 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
          We&apos;re Working on This Feature
        </h1>

        <p className="text-muted-foreground mt-4 text-sm leading-7 sm:text-base">
          This section of the Rise Up Ruqyah workspace is not available yet. We&apos;re actively
          building it and will roll it out in an upcoming update.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5"
          >
            <LayoutDashboard size={17} />
            <span>Back to Overview</span>
            <ArrowRight size={16} />
          </Link>

          <button
            type="button"
            onClick={() => router.back()}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all"
          >
            <ArrowLeft size={17} />
            <span>Go Back</span>
          </button>
        </div>

        {/* Footer Brand */}
        <div className="border-border mt-12 border-t pt-6">
          <p className="text-foreground font-serif text-base font-semibold">Rise Up Ruqyah</p>
          <p className="text-muted-foreground mt-1 text-xs tracking-wider uppercase">
            Admin Workspace
          </p>
        </div>
      </div>
    </section>
  );
}
