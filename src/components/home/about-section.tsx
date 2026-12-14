import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-5 lg:px-8">
        <div className="grid items-center gap-10 overflow-hidden rounded-2xl bg-[#F8F5EE] md:grid-cols-2">
          {/* Text */}
          <div className="p-7 sm:p-12">
            <span className="text-orange text-xs font-bold tracking-[0.2em] uppercase">
              About Us
            </span>

            <h2 className="font-heading text-primary mt-3 text-3xl font-bold sm:text-4xl">
              About Rise Up Ruqyah
            </h2>

            <p className="mt-5 text-ms font-semibold leading-8 text-gray-700">
              রুকইয়াহ, ইসলামী জ্ঞান এবং আত্মিক সুস্থতা নিয়ে আমাদের এই উদ্যোগ। কুরআন ও সুন্নাহর আলোকে সঠিক
              জ্ঞান অর্জন এবং মানুষের মাঝে সচেতনতা তৈরি করাই Rise Up Ruqyah-এর লক্ষ্য।
            </p>

            <p className="mt-3 text-ms font-semibold leading-8 text-gray-700">
              আমাদের সঙ্গে থাকুন, জানুন এবং ইসলামের আলোকে একটি সুন্দর ও প্রশান্তিময় জীবন গড়ে তুলুন।
            </p>

            <Link
              href="/about"
              className="bg-primary hover:bg-primary-dark mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all"
            >
              Learn More
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Image */}
          <div className="relative min-h-[280px] overflow-hidden md:min-h-[400px]">
            <Image
              src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1000&q=85"
              alt="Open Quran on a wooden book stand"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#F8F5EE]/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
