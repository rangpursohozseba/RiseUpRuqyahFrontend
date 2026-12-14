import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock3, CalendarDays } from "lucide-react";

const articles = [
  {
    title: "What is Ruqyah?",
    category: "Ruqyah",
    description: "রুকইয়াহ কী এবং ইসলামে এর গুরুত্ব ও সঠিক পদ্ধতি সম্পর্কে জানুন।",
    image:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=700&q=85",
    date: "Nov 20, 2025",
    readTime: "5 min read",
    slug: "what-is-ruqyah",
  },
  {
    title: "The Power of Dua",
    category: "Islamic Guidance",
    description: "দোয়ার মাধ্যমে আল্লাহর কাছে সাহায্য চাওয়ার গুরুত্ব ও ফজিলত।",
    image:
      "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=700&q=85",
    date: "Nov 18, 2025",
    readTime: "6 min read",
    slug: "power-of-dua",
  },
  {
    title: "Peace in Islam",
    category: "Spiritual Health",
    description: "ইসলামের আলোকে মানসিক প্রশান্তি ও আত্মিক শান্তি অর্জনের উপায়।",
    image:
      "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=700&q=85",
    date: "Nov 16, 2025",
    readTime: "4 min read",
    slug: "peace-in-islam",
  },
];

export default function LatestBlogs() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <div className="relative flex items-center justify-center">
            <span className="bg-secondary absolute inset-x-0 h-px"></span>
            <h2 className="font-heading text-primary bg-background relative px-6 text-3xl font-bold sm:text-4xl">
              Latest Blogs
            </h2>
          </div>

          <p className="text-secondary mt-3 text-xl font-semibold">
            সর্বশেষ ইসলামী জ্ঞান ও রুকইয়াহ বিষয়ক প্রবন্ধ
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Image */}
              <Link
                href={`/blog/${article.slug}`}
                className="relative block aspect-[16/10] overflow-hidden"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="bg-primary absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-white">
                  {article.category}
                </span>
              </Link>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-heading text-primary group-hover:text-orange text-xl font-bold transition-colors">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h3>

                <p className="mt-3 line-clamp-2 text-sm leading-7 text-gray-600">
                  {article.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-gray-100 pt-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <CalendarDays size={13} />
                    {article.date}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock3 size={13} />
                    {article.readTime}
                  </span>
                </div>

                <Link
                  href={`/blog/${article.slug}`}
                  className="text-primary hover:text-orange mt-4 inline-flex items-center gap-2 text-sm font-bold transition-colors"
                >
                  Read More
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="border-primary text-primary hover:bg-primary inline-flex items-center gap-2 rounded-full border px-7 py-3 text-sm font-semibold transition-all hover:text-white"
          >
            View All Articles
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
