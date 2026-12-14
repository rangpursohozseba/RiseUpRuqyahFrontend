import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-primary relative isolate overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-white via-white/90 to-white/20 md:to-transparent" />

      <div className="container mx-auto grid min-h-135 items-center px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-primary inline-flex items-center gap-2 text-sm font-bold tracking-[0.2em] uppercase">
            {/*<span className="bg-orange h-0.5 w-8" />*/}
            Spiritual Wellness
          </span>

          <h1 className="text-primary text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            Rise Up Ruqyah
          </h1>

          <h2 className="text-secondary text-xl font-bold sm:text-2xl">
            Know · Heal · Live Better
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 flex flex-col justify-conter items-start text-primary">
            <span className="font-bold text-2xl">কুরআন ও সুন্নাহর আলোকে রুকইয়াহ,</span>
            <span className="font-bold text-2xl">আত্মিক সুস্থতা এবং ইসলামী জীবন সম্পর্কে জানুন।</span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/blog"
              className="bg-primary hover:bg-primary-dark inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-1"
            >
              Explore Articles
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/contact"
              className="border-primary text-primary hover:bg-primary inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all hover:text-white"
            >
              Learn About Ruqyah
            </Link>
          </div>
        </div>

        {/* Decorative brand accent */}
        <div className="hidden lg:block" />
      </div>
    </section>
  );
}
