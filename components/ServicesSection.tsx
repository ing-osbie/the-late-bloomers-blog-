"use client";

import { SERVICES } from "@/data/networkData";
import { ArrowUpRight } from "lucide-react";
import { useContactAction } from "@/components/SiteShell";

interface ServicesSectionProps {
  onOpenAction?: (actionType: string) => void;
}

export default function ServicesSection({ onOpenAction }: ServicesSectionProps) {
  const openContact = useContactAction();
  const handleOpenAction = onOpenAction ?? openContact;
  return (
    <section id="services" className="py-16 sm:py-20 border-t border-gray-100">
      <div className="max-w-3xl mb-12 sm:mb-16">
        <span className="inline-block text-[#0d5947] text-xs font-semibold uppercase tracking-wider mb-3">
          Our Services & Capabilities
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
          Integrated solutions for media, events, and strategic growth.
        </h2>
        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          We collaborate with brands, businesses, institutions, professionals, creatives and event organisers to develop content that communicates their message and showcases their work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((srv) => (
          <div
            key={srv.id}
            className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Service Content */}
              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0d5947] transition-colors leading-snug">
                  {srv.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {srv.description}
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="px-6 pb-6 pt-0">
              <button
                onClick={() => handleOpenAction(srv.ctaAction)}
                className="w-full bg-[#f4faf7] hover:bg-[#d7f5ec] text-[#0d5947] font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer border border-[#d3ede4]"
              >
                <span>{srv.cta}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Corporate Partnerships Box */}
      <div className="mt-12 bg-white text-gray-900 rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-gray-100 shadow-sm">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0d5947]">
            Strategic Alignment
          </span>
          <h3 className="text-2xl font-bold mt-1 text-white">
            Corporate Partnerships & Sponsorships
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 mt-2 max-w-xl leading-relaxed">
            We partner with regional and international enterprises to sponsor high-visibility summits, awards galas, and sustainable community empowerment campaigns.
          </p>
        </div>
        <button
          onClick={() => handleOpenAction("impact")}
            className="bg-[#d7f5ec] hover:bg-[#c2eee1] text-[#0d5947] font-bold text-sm px-6 py-3 rounded-xl transition-all shrink-0 cursor-pointer"
        >
          Explore Partnership
        </button>
      </div>
    </section>
  );
}
