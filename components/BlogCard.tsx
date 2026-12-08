import Image from "next/image";
import Link from "next/link";
import { Post } from "@/data/posts";

interface BlogCardProps {
  post: Post;
  priority?: boolean;
}

export default function BlogCard({ post, priority = false }: BlogCardProps) {
  return (
    <article className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-300 h-full">
      {/* Card Cover Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-50">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {/* Subtle category tag badge on hover/display */}
        <div className="absolute top-3.5 left-3.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="bg-white/95 backdrop-blur-sm text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">
            {post.category}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
        <div>
          <h2 className="text-[19px] sm:text-[20px] font-bold text-gray-900 leading-[1.35] tracking-[-0.01em] mb-3 group-hover:text-[#0b4d3d] transition-colors line-clamp-2">
            <Link
              href={`/blog/${post.slug}`}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-2xl"
            >
              {post.title}
            </Link>
          </h2>

          <p className="text-[14px] text-gray-500 leading-relaxed line-clamp-3 mb-6">
            {post.excerpt}
          </p>
        </div>

        {/* Card Footer: Author & Date */}
        <footer className="pt-4 border-t border-gray-50 flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-full overflow-hidden bg-gray-100 shrink-0 border border-gray-100">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex items-center text-sm">
            <span className="font-medium text-gray-800 text-[14px]">
              {post.author.name}
            </span>
            <span className="text-gray-300 mx-2 text-xs select-none">|</span>
            <time className="text-[13px] text-gray-400 font-normal">
              {post.publishedAt}
            </time>
          </div>
        </footer>
      </div>
    </article>
  );
}
