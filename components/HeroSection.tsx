"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { useContactAction } from "@/components/SiteShell";

interface HeroSectionProps {
  onOpenPartner?: () => void;
}

export default function HeroSection({ onOpenPartner }: HeroSectionProps) {
  const openContact = useContactAction();
  return (
    <section className="w-full pb-12 sm:pb-16" aria-label="Hero">
      {/* Full-width Hero Showcase Image (No round corners, spans full width) */}
      <div className="relative w-full overflow-hidden bg-black shadow-2xl">
        <Image
          src="/images/hero-banner-hd.webp"
          alt="Master Andy Kofi Kaiser conferring The Late Bloomers Network sash of honor"
          width={2560}
          height={1708}
          priority
          unoptimized
          sizes="100vw"
          className="w-full h-auto block object-cover object-top origin-top max-h-[85vh]"
        />
      </div>

      {/* Caption & Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-gray-600">
        <p className="font-medium text-gray-800">
          Master Andy Kofi Kaiser conferring the official sash of honor at our flagship awards investiture.
        </p>

        <div className="flex items-center gap-5 text-sm">
          <Link
            href="/about"
            className="inline-flex items-center gap-1 font-medium text-emerald-800 hover:text-emerald-950 transition-colors"
          >
            <span>Our Story</span>
            <ArrowDown size={14} />
          </Link>
          <button
            onClick={onOpenPartner ?? (() => openContact("general"))}
            className="font-semibold text-[#0d5947] bg-[#d7f5ec] hover:bg-[#c4ede2] px-4 py-1.5 transition-colors cursor-pointer"
          >
            Partner With Us
          </button>
        </div>
      </div>
    </section>
  );
}
