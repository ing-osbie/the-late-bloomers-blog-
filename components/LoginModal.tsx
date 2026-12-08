"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Mail, Lock, ArrowRight } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="text-center mb-6">
          <div className="relative h-14 w-32 mx-auto mb-4">
            <Image
              src="/images/late-bloomers-logo-transparent.png"
              alt="The Late Bloomers Network"
              fill
              className="object-contain"
            />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Welcome back</h3>
          <p className="text-xs text-gray-500 mt-1">
            Sign in to access your reader profile and saved articles.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-3">
              ✓
            </div>
            <p className="text-sm font-semibold text-gray-800">
              Successfully logged in!
            </p>
            <button
              onClick={onClose}
              className="mt-5 text-xs text-emerald-800 font-semibold bg-[#d7f5ec] px-5 py-2.5 rounded-xl hover:bg-[#c2eee1] transition-colors"
            >
              Continue Reading
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50/70 border border-gray-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-gray-700">
                  Password
                </label>
                <a
                  href="#forgot"
                  onClick={(e) => e.preventDefault()}
                  className="text-xs text-emerald-700 hover:underline"
                >
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50/70 border border-gray-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0d5947] hover:bg-[#093d31] text-white font-medium text-sm py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              Sign In
              <ArrowRight size={16} />
            </button>

            <p className="text-center text-xs text-gray-500 pt-2">
              Don&apos;t have an account?{" "}
              <a
                href="#signup"
                onClick={(e) => e.preventDefault()}
                className="font-semibold text-emerald-800 hover:underline"
              >
                Create one
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
