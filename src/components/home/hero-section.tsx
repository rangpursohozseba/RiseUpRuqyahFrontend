import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-primary relative isolate overflow-hidden">
      {/* Background Image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Gradient Overlay for Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-white via-white/95 to-white/75 sm:via-white/90 sm:to-white/30 md:to-transparent"
      />

      <div className="container mx-auto grid min-h-[420px] items-center px-5 py-14 sm:min-h-[480px] sm:px-6 sm:py-16 lg:min-h-[540px] lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="max-w-2xl text-left">
          <span className="text-primary inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
            <span className="bg-secondary h-1.5 w-1.5 rounded-full" />
            Spiritual Wellness
          </span>

          <h1 className="text-primary mt-2 font-serif text-3xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Rise Up Ruqyah
          </h1>

          <h2 className="text-secondary mt-1.5 text-lg font-bold sm:mt-2 sm:text-2xl">
            Know · Heal · Live Better
          </h2>

          <p className="text-primary mt-5 flex max-w-xl flex-col items-start space-y-1 text-base leading-relaxed sm:mt-6">
            <span className="text-lg font-bold sm:text-xl lg:text-2xl">
              কুরআন ও সুন্নাহর আলোকে রুকইয়াহ,
            </span>
            <span className="text-lg font-bold sm:text-xl lg:text-2xl">
              আত্মিক সুস্থতা এবং ইসলামী জীবন সম্পর্কে জানুন।
            </span>
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-start gap-3 sm:mt-8">
            <Link
              href="/blogs"
              className="group bg-primary hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>Explore Articles</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/contact"
              className="border-primary text-primary hover:bg-primary inline-flex items-center justify-center gap-2 rounded-full border bg-white/80 px-5 py-2.5 text-xs font-semibold backdrop-blur-xs transition-all hover:text-white sm:px-6 sm:py-3 sm:text-sm"
            >
              <CalendarCheck size={16} className="text-secondary shrink-0" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>

        {/* Decorative brand accent column */}
        <div className="hidden lg:block" />
      </div>
    </section>
  );
}
