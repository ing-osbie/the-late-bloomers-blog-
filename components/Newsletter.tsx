"use client";

import { useState } from "react";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="my-12 sm:my-16 bg-gradient-to-br from-slate-50 via-[#f3f9f7] to-[#e8f6f2] rounded-3xl p-8 sm:p-12 lg:p-16 border border-emerald-900/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      
      <div className="relative max-w-2xl mx-auto text-center">
        <span className="inline-block bg-[#d7f5ec] text-[#0d5947] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
          Weekly Insights
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
          Stay ahead with the Muse newsletter
        </h2>
        <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed">
          Get curated design strategies, product updates, and creative inspiration delivered straight to your inbox every Thursday. No fluff, ever.
        </p>

        {subscribed ? (
          <div className="flex items-center justify-center gap-2 p-4 bg-emerald-100/70 border border-emerald-300 text-emerald-900 rounded-2xl text-sm font-medium animate-in fade-in duration-300">
            <CheckCircle2 size={18} className="text-emerald-700" />
            Thank you for subscribing! Check your inbox soon.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <div className="relative flex-1">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                className="w-full bg-white pl-11 pr-4 py-3 text-sm text-gray-800 rounded-xl border border-gray-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none shadow-sm transition-all"
              />
            </div>
            <button
              type="submit"
              className="bg-[#0d5947] hover:bg-[#093d31] text-white font-medium text-sm px-6 py-3 rounded-xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              Subscribe
              <ArrowRight size={16} />
            </button>
          </form>
        )}

        <p className="text-xs text-gray-400 mt-4">
          Join over 14,000+ designers and founders. Unsubscribe anytime with 1-click.
        </p>
      </div>
    </section>
  );
}
