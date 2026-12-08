"use client";

import Link from "next/link";
import { useState } from "react";
import BrandLogo from "./BrandLogo";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenPartner?: () => void;
  onOpenLogin?: () => void;
}

export default function Navbar({ onOpenPartner, onOpenLogin }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white/90 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <BrandLogo />

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          <Link
            href="/about"
            className="text-[14px] font-medium text-gray-700 hover:text-emerald-800 transition-colors"
          >
            Story & Values
          </Link>
          <Link
            href="/services"
            className="text-[14px] font-medium text-gray-700 hover:text-emerald-800 transition-colors"
          >
            Services
          </Link>
          <Link
            href="/awards"
            className="text-[14px] font-medium text-gray-700 hover:text-emerald-800 transition-colors"
          >
            Awards & Summits
          </Link>
          <Link
            href="/foundation"
            className="text-[14px] font-medium text-gray-700 hover:text-emerald-800 transition-colors"
          >
            Bloom Care
          </Link>
          <Link
            href="/leadership"
            className="text-[14px] font-medium text-gray-700 hover:text-emerald-800 transition-colors"
          >
            Leadership
          </Link>
          <Link
            href="/blog"
            className="text-[14px] font-medium text-gray-700 hover:text-emerald-800 transition-colors"
          >
            Blog
          </Link>

          <button
            onClick={onOpenPartner}
            className="bg-[#d7f5ec] hover:bg-[#c2eee1] text-[#0d5947] font-semibold text-[14px] px-5 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow cursor-pointer"
          >
            Partner With Us
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={onOpenPartner}
            className="bg-[#d7f5ec] text-[#0d5947] font-semibold text-xs px-3.5 py-1.5 rounded-lg"
          >
            Partner
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-gray-100 bg-white px-6 py-6 space-y-3.5 animate-in slide-in-from-top duration-200">
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-gray-800 hover:text-emerald-800"
          >
            Story & Values
          </Link>
          <Link
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-gray-800 hover:text-emerald-800"
          >
            Services
          </Link>
          <Link
            href="/awards"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-gray-800 hover:text-emerald-800"
          >
            Awards & Summits
          </Link>
          <Link
            href="/foundation"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-gray-800 hover:text-emerald-800"
          >
            Bloom Care Foundation
          </Link>
          <Link
            href="/leadership"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-gray-800 hover:text-emerald-800"
          >
            Leadership
          </Link>
          <Link
            href="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-gray-800 hover:text-emerald-800"
          >
            Blog & Insights
          </Link>
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPartner?.();
              }}
              className="w-full text-center bg-[#d7f5ec] text-[#0d5947] font-semibold text-sm py-2.5 rounded-xl"
            >
              Partner With Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
