"use client";

import { useState } from "react";
import { Heart, Bookmark, Check, Link as LinkIcon, Share2 } from "lucide-react";

interface ShareBarProps {
  title: string;
}

export default function ShareBar({ title }: ShareBarProps) {
  const [likes, setLikes] = useState(42);
  const [hasLiked, setHasLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleLike = () => {
    if (hasLiked) {
      setLikes((prev) => prev - 1);
      setHasLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    }
  };

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex items-center justify-between py-6 my-8 border-y border-gray-100">
      {/* Interaction buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            hasLiked
              ? "bg-rose-50 text-rose-600 border border-rose-200"
              : "bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200"
          }`}
          aria-label="Like article"
        >
          <Heart size={14} className={hasLiked ? "fill-rose-500" : ""} />
          <span>{likes}</span>
        </button>

        <button
          onClick={() => setBookmarked(!bookmarked)}
          className={`p-2 rounded-full text-xs transition-all cursor-pointer ${
            bookmarked
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200"
          }`}
          title={bookmarked ? "Saved" : "Save article"}
          aria-label="Bookmark article"
        >
          <Bookmark size={14} className={bookmarked ? "fill-emerald-700" : ""} />
        </button>
      </div>

      {/* Share options */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400 font-medium mr-1 hidden sm:inline">
          Share:
        </span>
        <button
          onClick={handleCopy}
          className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200 text-xs transition-all flex items-center gap-1 cursor-pointer"
          title="Copy link"
        >
          {copied ? (
            <span className="text-emerald-700 flex items-center gap-1 font-medium">
              <Check size={14} /> Copied
            </span>
          ) : (
            <LinkIcon size={14} />
          )}
        </button>
        {/* X / Twitter icon */}
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
            title
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200 text-xs transition-all"
          title="Share on X"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        {/* LinkedIn icon */}
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200 text-xs transition-all"
          title="Share on LinkedIn"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c-.88 0-1.59-.71-1.59-1.59s.71-1.59 1.59-1.59 1.59.71 1.59 1.59-.71 1.59-1.59 1.59M7.86 18.5v-8.37H5.07v8.37h2.79z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
