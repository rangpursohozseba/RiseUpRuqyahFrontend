import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Tag } from "lucide-react";
import {
  getCategoryByIdServer,
  getPublishedBlogBySlugServer,
  getRelatedPublishedBlogsServer,
} from "@/features/blog/server";
import BlogShareBar from "@/components/dashboard/blogs/BlogShareBar";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getPublishedBlogBySlugServer(slug);

  if (!blog) {
    return {
      title: "Article Not Found | Rise Up Ruqyah",
    };
  }

  const title = blog.metaTitle?.trim() || `${blog.title} | Rise Up Ruqyah`;
  const description =
    blog.metaDescription?.trim() ||
    blog.excerpt?.trim() ||
    "Authentic Ruqyah guides, daily Adhkar, and Sunnah-based spiritual wellness from Rise Up Ruqyah.";

  return {
    title,
    description,
    keywords: blog.metaKeywords?.length ? blog.metaKeywords : undefined,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: blog.publishedAt ?? blog.createdAt,
      modifiedTime: blog.updatedAt,
      images: blog.coverImageUrl ? [{ url: blog.coverImageUrl, alt: blog.title }] : undefined,
    },
    twitter: {
      card: blog.coverImageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: blog.coverImageUrl ? [blog.coverImageUrl] : undefined,
    },
  };
}

function BlogDetailSkeleton() {
  return (
    <div className="bg-background min-h-screen pb-16">
      <section className="bg-[#0E3F4F] text-white">
        <div className="mx-auto max-w-3xl animate-pulse space-y-5 px-4 py-10 sm:px-6 sm:py-14">
          <div className="h-4 w-28 rounded bg-white/15" />
          <div className="h-6 w-32 rounded-full bg-white/15" />
          <div className="h-9 w-4/5 rounded bg-white/20" />
          <div className="h-4 w-full rounded bg-white/15" />
          <div className="h-4 w-2/3 rounded bg-white/15" />
        </div>
      </section>

      <div className="mx-auto max-w-3xl animate-pulse space-y-4 px-4 pt-8 sm:px-6">
        <div className="bg-muted aspect-[16/9] w-full rounded-2xl" />
        <div className="bg-muted h-4 w-full rounded" />
        <div className="bg-muted h-4 w-11/12 rounded" />
        <div className="bg-muted h-4 w-4/5 rounded" />
      </div>
    </div>
  );
}

async function BlogDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await getPublishedBlogBySlugServer(slug);

  if (!blog) {
    notFound();
  }

  const [category, relatedBlogs] = await Promise.all([
    blog.categoryId ? getCategoryByIdServer(blog.categoryId) : Promise.resolve(null),
    getRelatedPublishedBlogsServer(blog.categoryId, blog.id),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.metaDescription || blog.excerpt,
    image: blog.coverImageUrl ? [blog.coverImageUrl] : undefined,
    datePublished: blog.publishedAt ?? blog.createdAt,
    dateModified: blog.updatedAt,
    publisher: {
      "@type": "Organization",
      name: "Rise Up Ruqyah",
    },
  };

  return (
    <div className="bg-background min-h-screen pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Dark Teal Header Banner */}
      <section className="relative overflow-hidden bg-[#0E3F4F] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1647232218100-c52549759c3f?w=1600&auto=format&fit=crop&q=80&ixlib=rb-4.1.0')",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B3543]/95 via-[#0E3F4F]/90 to-[#0B3543]/95"
        />

        <div className="relative container mx-auto space-y-5 px-4 py-10 sm:px-6 sm:py-14">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Our Blog</span>
          </Link>

          {/* Category & Featured Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
              </span>
            )}

            {blog.featured && (
              <span className="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-xs font-semibold">
                Featured
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="font-serif text-2xl leading-tight font-bold tracking-tight text-white sm:text-4xl">
            {blog.title}
          </h1>

          {/* Excerpt */}
          {blog.excerpt && (
            <p className="text-sm leading-relaxed text-white/85 sm:text-base">{blog.excerpt}</p>
          )}

          {/* Meta Row */}
          <div className="flex flex-wrap items-center gap-4 border-t border-white/15 pt-4 text-xs text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(blog.publishedAt ?? blog.createdAt)}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {blog.readingTimeMin} min read
            </span>
          </div>
        </div>
      </section>

      {/* Main Article Body */}
      <article className="container mx-auto px-4 pt-8 sm:px-6">
        {/* Optional Cover Image */}
        {blog.coverImageUrl && (
          <div className="border-border bg-muted mb-8 overflow-hidden rounded-2xl border shadow-sm">
            <img
              src={blog.coverImageUrl}
              alt={blog.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        {/* TipTap HTML Content */}
        <div
          className="text-foreground [&_blockquote]:border-primary [&_blockquote]:bg-primary/5 [&_h2]:text-foreground [&_h3]:text-foreground [&_p]:text-foreground/90 [&_strong]:text-foreground space-y-5 text-base leading-relaxed [&_blockquote]:my-6 [&_blockquote]:rounded-r-xl [&_blockquote]:border-l-4 [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:italic [&_blockquote[dir='rtl']]:rounded-l-xl [&_blockquote[dir='rtl']]:rounded-r-none [&_blockquote[dir='rtl']]:border-r-4 [&_blockquote[dir='rtl']]:border-l-0 [&_blockquote[dir='rtl']]:text-right [&_blockquote[dir='rtl']]:text-xl [&_blockquote[dir='rtl']]:leading-loose [&_blockquote[dir='rtl']]:not-italic [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-bold sm:[&_h2]:text-2xl [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:font-serif [&_h3]:text-lg [&_h3]:font-semibold [&_li]:my-1.5 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-6 [&_p]:leading-7 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Keywords & Share Footer */}
        <div className="border-border mt-10 flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            {blog.metaKeywords && blog.metaKeywords.length > 0 && (
              <>
                <Tag className="text-muted-foreground mr-1 h-3.5 w-3.5" />
                {blog.metaKeywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="bg-muted text-muted-foreground rounded-md px-2.5 py-1 text-xs font-medium"
                  >
                    {keyword}
                  </span>
                ))}
              </>
            )}
          </div>

          <BlogShareBar title={blog.title} />
        </div>
      </article>

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <section className="container mx-auto mt-14 space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <h2 className="text-foreground shrink-0 font-serif text-xl font-bold sm:text-2xl">
              Related Articles
            </h2>
            <span className="bg-border block h-px w-full" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedBlogs.map((item) => (
              <article
                key={item.id}
                className="group bg-card border-border flex flex-col justify-between overflow-hidden rounded-2xl border shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <Link
                    href={`/blogs/${item.slug}`}
                    className="bg-muted relative block aspect-[16/10] overflow-hidden"
                  >
                    {item.coverImageUrl ? (
                      <img
                        src={item.coverImageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="from-primary/15 via-accent/15 to-secondary/15 flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-4 text-center">
                        <BookOpen className="text-primary/65 mb-1 h-7 w-7" />
                        <span className="text-primary/80 font-serif text-xs font-semibold">
                          Rise Up Ruqyah
                        </span>
                      </div>
                    )}
                  </Link>

                  <div className="space-y-2 p-5">
                    <h3 className="text-foreground group-hover:text-primary line-clamp-2 font-serif text-base font-bold transition-colors">
                      <Link href={`/blogs/${item.slug}`}>{item.title}</Link>
                    </h3>
                    {item.excerpt && (
                      <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">
                        {item.excerpt}
                      </p>
                    )}
                  </div>
                </div>

                <div className="border-border flex items-center justify-between border-t px-5 py-3 text-xs">
                  <span className="text-muted-foreground">{item.readingTimeMin} min read</span>
                  <Link
                    href={`/blogs/${item.slug}`}
                    className="text-primary inline-flex items-center gap-1 font-semibold"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function BlogDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<BlogDetailSkeleton />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
