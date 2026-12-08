"use client";

import Link from "next/link";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-gray-100">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <BrandLogo />
            <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
              The Late Bloomers Network is a registered corporate network operating across media, events, talent management, creative services, and impact-driven initiatives.
            </p>
          </div>

          {/* Links Column 1: Network */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              The Network
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  Our Story & Evolution
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  8 Core Values
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  Stories & Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Services & Awards */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Services & Awards
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  Media & Production
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  Events & Conferences
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  Talent Management
                </Link>
              </li>
              <li>
                <Link href="/awards" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  9 Flagship Summits
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Impact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Bloom Care Foundation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/foundation" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  Seeds of Hope
                </Link>
              </li>
              <li>
                <Link href="/foundation" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  5 Focus Areas
                </Link>
              </li>
              <li>
                <Link href="/foundation" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  Girls’ Menstrual Health
                </Link>
              </li>
              <li>
                <Link href="/foundation" className="text-gray-600 hover:text-emerald-800 transition-colors">
                  Volunteer & Partner
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© 2026 The Late Bloomers Network. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Seeds of Hope, Acts of Love</span>
            <span>Ghana & Africa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
