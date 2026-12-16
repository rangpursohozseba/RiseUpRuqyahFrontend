"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Home, LayoutDashboard, SearchX } from "lucide-react";

interface NotFoundViewProps {
  variant?: "public" | "dashboard";
}

export default function NotFoundView({ variant = "public" }: NotFoundViewProps) {
  const router = useRouter();
  const isDashboard = variant === "dashboard";

  const homeHref = isDashboard ? "/dashboard" : "/";
  const homeLabel = isDashboard ? "Back to Dashboard" : "Back to Home";
  const HomeIcon = isDashboard ? LayoutDashboard : Home;

  return (
    <section
      className={`bg-background relative flex items-center justify-center overflow-hidden px-5 ${
        isDashboard
          ? "border-border bg-card min-h-[calc(100vh-8rem)] rounded-2xl border py-14"
          : "min-h-[75vh] py-20"
      }`}
    >
      {/* Decorative Background */}
      <div className="bg-primary/5 pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full blur-3xl" />
      <div className="bg-secondary/10 pointer-events-none absolute -right-32 -bottom-32 h-80 w-80 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-xl text-center">
        {/* Icon */}
        <div className="border-accent/40 bg-card mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border shadow-lg">
          <SearchX size={42} className="text-primary" strokeWidth={1.5} />
        </div>

        {/* Error Code */}
        <h1 className="text-primary font-serif text-7xl font-bold tracking-tight sm:text-8xl">
          404
        </h1>

        {/* Message */}
        <div className="mt-5">
          <span className="text-secondary text-xs font-bold tracking-[0.25em] uppercase">
            {isDashboard ? "Dashboard · Page Not Found" : "Page Not Found"}
          </span>

          <h2 className="text-primary mt-3 font-serif text-3xl font-bold sm:text-4xl">
            {isDashboard ? "Route Not Found" : "Lost Your Way?"}
          </h2>

          <p className="text-muted-foreground mt-5 text-base leading-8">
            {isDashboard
              ? "The dashboard section or record you are looking for does not exist or may have been moved."
              : "দুঃখিত! আপনি যে পৃষ্ঠাটি খুঁজছেন সেটি খুঁজে পাওয়া যায়নি। পৃষ্ঠাটি সরানো হয়েছে, নাম পরিবর্তন করা হয়েছে অথবা সাময়িকভাবে উপলব্ধ নেই।"}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={homeHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-md transition-all hover:-translate-y-0.5"
          >
            <HomeIcon size={17} />
            {homeLabel}
            <ArrowRight size={16} />
          </Link>

          <button
            type="button"
            onClick={() => router.back()}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-sm font-semibold transition-all"
          >
            <ArrowLeft size={17} />
            Go Back
          </button>
        </div>

        {/* Footer Text */}
        <div className="border-border mt-12 border-t pt-7">
          <p className="text-destructive font-serif text-lg font-semibold">Rise Up Ruqyah</p>
          <p className="text-muted-foreground mt-1 text-xs tracking-wider">
            {isDashboard ? "ADMIN WORKSPACE" : "KNOW · HEAL · LIVE BETTER"}
          </p>
        </div>
      </div>
    </section>
  );
}
