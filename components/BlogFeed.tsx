"use client";

import { useState, useMemo } from "react";
import { POSTS, Post } from "@/data/posts";
import BlogCard from "./BlogCard";
import { Search, X } from "lucide-react";

export default function BlogFeed() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return POSTS.filter((post) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.name.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);

      return matchesSearch;
    });
  }, [searchQuery]);

  return (
    <section id="blog" className="w-full pt-16 sm:pt-20">
      {/* Blog Heading Section - faithful to Dribbble design */}
      <div className="pb-8 md:pb-12">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0d5947]">
            Editorial & Stories
          </span>
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-[54px] font-bold tracking-tight text-gray-900 mb-3">
          Blog
        </h2>
        <p className="text-base sm:text-lg text-gray-500 font-normal max-w-2xl">
          Latest news, behind-the-scenes stories, event highlights, and insights from The Late Bloomers Network.
        </p>

        {/* Search */}
        <div className="mt-8">
          <div className="relative w-full max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles & stories..."
              className="w-full bg-white pl-10 pr-9 py-2 text-sm text-gray-800 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition-all placeholder:text-gray-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid of Blog Cards */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 lg:gap-8 pb-16">
          {filteredPosts.map((post, idx) => (
            <BlogCard key={post.id} post={post} priority={idx < 3} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-gray-50/50 rounded-2xl border border-dashed border-gray-200 my-8">
          <p className="text-gray-500 text-base mb-3">
            No stories found matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            onClick={() => setSearchQuery("")}
            className="text-xs font-semibold text-emerald-800 bg-[#d7f5ec] px-4 py-2 rounded-lg hover:bg-[#c2eee1] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
