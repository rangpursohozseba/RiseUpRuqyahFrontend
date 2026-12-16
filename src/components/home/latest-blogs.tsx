import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Clock3 } from "lucide-react";
import { getLatestPublishedBlogsServer } from "@/features/blog/server";

function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function LatestBlogsSkeleton() {
  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="bg-card border-border animate-pulse overflow-hidden rounded-xl border shadow-sm"
        >
          <div className="bg-muted aspect-[16/10]" />
          <div className="space-y-3 p-5">
            <div className="bg-muted h-6 w-3/4 rounded" />
            <div className="bg-muted h-4 w-full rounded" />
            <div className="bg-muted h-4 w-2/3 rounded" />
            <div className="border-border mt-5 border-t pt-4">
              <div className="bg-muted h-3 w-1/2 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

async function LatestBlogsGrid() {
  const articles = await getLatestPublishedBlogsServer(3);

  if (articles.length === 0) {
    return (
      <div className="bg-card border-border rounded-xl border p-10 text-center shadow-sm">
        <BookOpen className="text-muted-foreground mx-auto mb-2 h-8 w-8 opacity-60" />
        <p className="text-foreground font-serif text-base font-semibold">
          No published articles yet
        </p>
        <p className="text-muted-foreground mt-1 text-xs">
          Check back soon for new Ruqyah and spiritual wellness guides.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map(({ blog, category }) => (
        <article
          key={blog.id}
          className="group bg-card border-border flex flex-col justify-between overflow-hidden rounded-xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div>
            {/* Image */}
            <Link
              href={`/blogs/${blog.slug}`}
              className="bg-muted relative block aspect-[16/10] overflow-hidden"
            >
              {blog.coverImageUrl ? (
                <img
                  src={blog.coverImageUrl}
                  alt={blog.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="from-primary/15 via-accent/15 to-secondary/15 flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-6 text-center">
                  <BookOpen className="text-primary/65 mb-1.5 h-8 w-8" />
                  <span className="text-primary/80 font-serif text-xs font-semibold">
                    Rise Up Ruqyah
                  </span>
                </div>
              )}

              {category && (
                <span className="bg-primary text-primary-foreground absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  {category.name}
                </span>
              )}
            </Link>

            {/* Content */}
            <div className="p-5 pb-0">
              <h3 className="font-heading text-primary group-hover:text-secondary line-clamp-2 text-xl font-bold transition-colors">
                <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
              </h3>

              {blog.excerpt && (
                <p className="text-muted-foreground mt-3 line-clamp-2 text-sm leading-7">
                  {blog.excerpt}
                </p>
              )}
            </div>
          </div>

          <div className="p-5 pt-0">
            <div className="border-border text-muted-foreground mt-5 flex flex-wrap items-center gap-4 border-t pt-4 text-xs">
              <span className="flex items-center gap-1">
                <CalendarDays size={13} />
                {formatDate(blog.publishedAt ?? blog.createdAt)}
              </span>

              <span className="flex items-center gap-1">
                <Clock3 size={13} />
                {blog.readingTimeMin} min read
              </span>
            </div>

            <Link
              href={`/blogs/${blog.slug}`}
              className="text-primary hover:text-secondary mt-4 inline-flex items-center gap-2 text-sm font-bold transition-colors"
            >
              <span>Read More</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function LatestBlogs() {
  return (
    <section className="bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <div className="relative flex items-center justify-center">
            <span className="bg-secondary absolute inset-x-0 h-px" />
            <h2 className="font-heading text-primary bg-background relative rounded-full px-6 py-0.5 text-3xl font-bold sm:text-4xl">
              Latest Blogs
            </h2>
          </div>

          <p className="text-secondary mt-3 text-lg font-semibold sm:text-xl">
            সর্বশেষ ইসলামী জ্ঞান ও রুকইয়াহ বিষয়ক প্রবন্ধ
          </p>
        </div>

        {/* Streamed SSR Blog Cards */}
        <Suspense fallback={<LatestBlogsSkeleton />}>
          <LatestBlogsGrid />
        </Suspense>

        {/* View All */}
        <div className="mt-12 text-center">
          <Link
            href="/blogs"
            className="border-primary text-primary hover:bg-primary inline-flex items-center gap-2 rounded-full border px-7 py-3 text-sm font-semibold transition-all hover:text-white"
          >
            <span>View All Articles</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
