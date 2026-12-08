"use client";

import { useState } from "react";
import BrandLogo from "./BrandLogo";
import { X, Send, Mail, User, Phone } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultAction?: string;
}

function getInitialInterest(action: string) {
  switch (action) {
    case "event":
    case "talent":
    case "project":
    case "impact":
      return action;
    default:
      return "general";
  }
}

export default function ContactModal({
  isOpen,
  onClose,
  defaultAction = "general",
}: ContactModalProps) {
  const [interest, setInterest] = useState(() => getInitialInterest(defaultAction));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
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

        <div className="mb-6">
          <BrandLogo className="mb-3" />
          <h3 className="text-2xl font-bold text-gray-900">Partner & Connect</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Connect with The Late Bloomers Network & Bloom Care Foundation team.
          </p>
        </div>

        {sent ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 bg-emerald-100 text-[#0d5947] rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              ✓
            </div>
            <h4 className="text-lg font-bold text-gray-900">Message Received!</h4>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-sm mx-auto leading-relaxed">
              Thank you for reaching out to The Late Bloomers Network. Master Andy Kofi Kaiser and our executive team will review your enquiry and respond promptly.
            </p>
            <button
              onClick={() => {
                setSent(false);
                onClose();
              }}
              className="mt-6 text-xs text-[#0d5947] font-semibold bg-[#d7f5ec] px-5 py-2.5 rounded-xl hover:bg-[#c2eee1] transition-colors"
            >
              Back to Overview
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4"
          >
            {/* Interest selection */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                How would you like to engage?
              </label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-gray-800"
              >
                <option value="general">General Enquiry / Introduction</option>
                <option value="event">Plan an Event / Awards & Summit With Us</option>
                <option value="talent">Talent Management & Development</option>
                <option value="project">Creative Services & Digital Marketing</option>
                <option value="impact">Partner With Bloom Care Foundation for Impact</option>
                <option value="sponsorship">Corporate Sponsorship & Partnerships</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Your Name / Organisation
              </label>
              <div className="relative">
                <User
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Andy Kofi / Acme Corp"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50/70 border border-gray-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                    placeholder="name@email.com"
                    className="w-full pl-10 pr-3 py-2.5 text-sm bg-gray-50/70 border border-gray-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Phone (Optional)
                </label>
                <div className="relative">
                  <Phone
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+233 ..."
                    className="w-full pl-10 pr-3 py-2.5 text-sm bg-gray-50/70 border border-gray-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Message / Project Details
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your event, collaboration, or foundation inquiry..."
                className="w-full p-3 text-sm bg-gray-50/70 border border-gray-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 outline-none transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0d5947] hover:bg-[#093d31] text-white font-medium text-sm py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Submit Inquiry</span>
              <Send size={15} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
