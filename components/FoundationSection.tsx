"use client";

import Image from "next/image";
import { BLOOM_CARE_FOUNDATION } from "@/data/networkData";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useContactAction } from "@/components/SiteShell";

interface FoundationSectionProps {
  onOpenGetInvolved?: () => void;
}

export default function FoundationSection({ onOpenGetInvolved }: FoundationSectionProps) {
  const f = BLOOM_CARE_FOUNDATION;
  const openContact = useContactAction();

  return (
    <section id="foundation" className="py-16 sm:py-24 border-t border-gray-100">
      {/* 1. Foundation Hero Showcase (Side-by-Side Layout directly on white background) */}
      <div className="mb-20 sm:mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Text Column (Left) */}
          <div className="w-full lg:col-span-7 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-2">
              {f.name}
            </h2>
            <p className="text-lg sm:text-xl font-semibold text-emerald-800 italic mb-5">
              &ldquo;{f.tagline}&rdquo;
            </p>

            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
              {f.about}
            </p>

            {/* Mission & Vision Dual Columns (clean, no box wrappers) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 pt-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0d5947] block mb-1.5">
                  Our Mission
                </span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {f.mission}
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0d5947] block mb-1.5">
                  Our Vision
                </span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {f.vision}
                </p>
              </div>
            </div>

            {/* Primary Action Button */}
            <div>
              <button
                onClick={onOpenGetInvolved ?? (() => openContact("impact"))}
                className="bg-[#0d5947] hover:bg-[#093d31] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Support Our Mission</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Image Column (Right) */}
          <div className="w-full lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-gray-100 bg-gray-50 group">
              <Image
                src="/images/WhatsApp Image 2026-10-31 at 19.44.02.jpeg"
                alt="Bloom Care Foundation"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs sm:text-sm font-medium text-gray-100 leading-snug">
                  {f.belief}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Core Focus Areas (Alternating Side-by-Side Layout on White Background) */}
      <div className="mb-20 sm:mb-28">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0d5947] block mb-2">
            Core Initiatives
          </span>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Our 5 Areas of Focus
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
            Targeted community interventions designed for measurable, sustainable impact across vulnerable families and underserved schools.
          </p>
        </div>

        {/* Alternating Zigzag Feature Rows (Open layout directly on white background) */}
        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {f.focusAreas.map((area, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <div key={area.id} className="py-2">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
                  {/* Image Column */}
                  <div
                    className={`w-full lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[16/10] sm:aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] group bg-gray-50">
                      <Image
                        src={area.image}
                        alt={area.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-emerald-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        Pillar 0{area.number}
                      </div>
                    </div>
                  </div>

                  {/* Text Column */}
                  <div
                    className={`w-full lg:col-span-6 flex flex-col justify-center ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0d5947] mb-2 block">
                      Focus Area 0{area.number}
                    </span>
                    <h4 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-4 leading-snug">
                      {area.title}
                    </h4>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 max-w-xl">
                      {area.description}
                    </p>

                    <div>
                      <button
                        onClick={onOpenGetInvolved ?? (() => openContact("impact"))}
                        className="inline-flex items-center gap-2 bg-[#f4faf7] hover:bg-[#d7f5ec] text-[#0d5947] font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition-all border border-[#d3ede4] cursor-pointer"
                      >
                        <span>Support This Initiative</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Foundation Core Values Section (Clean on white background) */}
      <div className="mb-20 sm:mb-28 pt-12 sm:pt-16 border-t border-gray-100">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0d5947] mb-2 block">
            Guiding Principles
          </span>
          <h4 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Our Foundation Core Values
          </h4>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            The ethical pillars guiding our community initiatives, humanitarian partnerships, and transparent stewardship.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {f.coreValues.map((v) => (
            <div
              key={v.title}
              className="p-6 rounded-2xl border border-gray-100 bg-[#fafcfb]/60"
            >
              <h5 className="text-base font-bold text-gray-900 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                {v.title}
              </h5>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. How You Can Get Involved (Side-by-Side Action Banner) */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2 block">
              Make A Difference
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 text-white">
              How You Can Get Involved
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6">
              Meaningful change requires collective effort. We welcome individuals, volunteers, businesses, institutions and organisations interested in supporting our mission:
            </p>

            <div className="space-y-3">
              {f.howToGetInvolved.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-800/80 border border-slate-700 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2">
                Partner With Us
              </span>
              <h4 className="text-lg font-bold text-white mb-3">
                Together, We Can Create Lasting Value
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed mb-6">
                Whether through approved project donations, donating supplies, or institutional collaboration, your partnership transforms lives.
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={onOpenGetInvolved ?? (() => openContact("impact"))}
                className="w-full bg-[#d7f5ec] hover:bg-[#c2eee1] text-[#0d5947] font-bold text-sm py-3 px-5 rounded-xl transition-all shadow-md cursor-pointer text-center"
              >
                Partner With Bloom Care Foundation
              </button>
              <p className="text-[11px] text-gray-400 text-center">
                Official social-impact initiative of The Late Bloomers Network
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
