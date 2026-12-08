"use client";

import Image from "next/image";
import { LEADERSHIP } from "@/data/networkData";
import { Quote, Sparkles, Award, Globe } from "lucide-react";
import { useEffect, useState } from "react";

export default function LeadershipSection() {
  const l = LEADERSHIP;
  const [nameRevealed, setNameRevealed] = useState(false);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setNameRevealed(true), 3000);
    return () => window.clearTimeout(revealTimer);
  }, []);

  return (
    <section id="leadership" className="py-16 sm:py-20 border-t border-gray-100">
      <div className="max-w-3xl mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
          Guided by vision, discipline and purposeful growth.
        </h2>
        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          Meet the founder behind the evolution of The Late Bloomers Network.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12">
          {/* Portrait */}
          <div className="lg:col-span-5 relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-md border border-gray-100">
            <Image
              src={l.image}
              alt=""
              fill
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-500 ${
                nameRevealed ? "opacity-100" : "opacity-0"
              }`}
            />
            <div
              aria-hidden={!nameRevealed}
              className={`absolute bottom-4 left-4 right-4 transition-[transform,opacity] duration-500 ease-out ${
                nameRevealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <h3 className="text-base font-bold text-white leading-tight drop-shadow-md">
                {l.name}
              </h3>
              <p className="text-xs font-semibold text-white drop-shadow-md">
                {l.title}
              </p>
            </div>
          </div>

          {/* Bio text */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs uppercase tracking-wider text-gray-400 font-bold block mb-1">
                Founder Spotlight
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {l.name}
              </h3>
              <p className="text-sm font-semibold text-emerald-800 mb-4">
                Ghanaian Entrepreneur, Media & Events Organiser, Creative Visionary
              </p>

              <div className="space-y-3.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
                {l.bio.slice(0, 4).map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Quote block */}
            <div className="bg-[#f2f9f6] p-5 sm:p-6 rounded-2xl border border-[#d2eee4] relative">
              <Quote className="text-emerald-700/20 absolute right-4 bottom-4 w-12 h-12 pointer-events-none" />
              <p className="text-xs sm:text-sm text-emerald-950 font-medium italic leading-relaxed">
                &ldquo;{l.quote}&rdquo;
              </p>
              <span className="text-[11px] font-bold text-emerald-800 mt-2 block">
                Master Andy Kofi Kaiser
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
