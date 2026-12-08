import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS } from "@/data/posts";
import BlogCard from "@/components/BlogCard";
import ShareBar from "@/components/ShareBar";
import Newsletter from "@/components/Newsletter";
import { ArrowLeft, Clock, Calendar, Sparkles } from "lucide-react";
import type { Metadata } from "next";

export function generateStaticParams() {
  return POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found | The Late Bloomers Network",
    };
  }

  return {
    title: `${post.title} | The Late Bloomers Network`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
        <div className="w-full max-w-4xl mx-auto px-6 sm:px-8 py-10 sm:py-14">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-8">
            <Link
              href="/blog"
              className="hover:text-gray-900 transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft size={14} />
              <span>Back to all stories</span>
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-emerald-800 font-medium">{post.category}</span>
          </nav>

          {/* Article Header */}
          <header className="mb-10">
            <div className="inline-block bg-[#d7f5ec] text-[#0d5947] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
              {post.category}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.2] mb-6">
              {post.title}
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed font-normal mb-8">
              {post.excerpt}
            </p>

            {/* Author Byline */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-100 border border-gray-200">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">
                    {post.author.name}
                  </h4>
                  <p className="text-xs text-emerald-800 font-medium">{post.author.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-gray-400" />
                  <span>{post.publishedAt}</span>
                </div>
                <span className="text-gray-300">|</span>
                <div className="flex items-center gap-1.5">
                  <Clock size={14} className="text-gray-400" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </header>

          {/* Featured Hero Cover Image */}
          <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden mb-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-gray-100">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Social Share & Engagement Bar */}
          <ShareBar title={post.title} />

          {/* Article Main Body Content */}
          <article className="prose prose-lg max-w-none prose-p:text-gray-700 prose-p:leading-relaxed prose-p:text-[17px] sm:prose-p:text-[18px] prose-p:mb-6">
            {post.content.map((paragraph, index) => (
              <div key={index}>
                <p className="whitespace-pre-line">{paragraph}</p>
                {/* Pull quote style mid-article */}
                {index === 1 && (
                  <blockquote className="my-10 p-6 sm:p-8 bg-slate-50/80 rounded-2xl border-l-4 border-[#0d5947] text-gray-800 italic text-lg sm:text-xl font-medium leading-relaxed">
                    &ldquo;Growth is a continuous process. A strong vision, consistent effort and the right opportunities can transform an idea into an institution with lasting impact.&rdquo;
                  </blockquote>
                )}
              </div>
            ))}

            {/* Key Takeaways box */}
            <div className="my-12 p-6 sm:p-8 bg-[#f4faf7] rounded-2xl border border-[#d2eee4]">
              <div className="flex items-center gap-2 text-[#0d5947] font-bold text-base mb-3">
                <Sparkles size={18} />
                <span>The Late Bloomers Network — Core Takeaway</span>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>High standards in every project, service, and strategic partnership.</li>
                <li>Empowering talents, recognizing excellence, and creating sustainable platforms.</li>
                <li>Direct community impact through Bloom Care Foundation and outreach initiatives.</li>
              </ul>
            </div>
          </article>

          {/* Author Bio Card */}
          <div className="my-12 p-6 sm:p-8 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-gray-200">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Written by
              </span>
              <h3 className="text-base font-bold text-gray-900 mt-0.5">
                {post.author.name}
              </h3>
              <p className="text-xs text-emerald-800 font-medium mb-1">
                {post.author.role}
              </p>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Driving innovation, creative excellence, and measurable impact across media, events, and community development under The Late Bloomers Network.
              </p>
            </div>
          </div>

          {/* Related Articles Section */}
          <section className="pt-12 border-t border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  More from The Network
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Continue exploring our story, initiatives, and impact
                </p>
              </div>
              <Link
                href="/blog"
                className="text-xs sm:text-sm font-semibold text-[#0d5947] hover:underline"
              >
                View all stories →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <BlogCard key={related.id} post={related} />
              ))}
            </div>
          </section>

          {/* Newsletter inside article */}
          <Newsletter />
        </div>
  );
}
