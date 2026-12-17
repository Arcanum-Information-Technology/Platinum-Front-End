"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";
import { createInquiryApi } from "@/lib/api";
import {
  DEFAULT_FRANCHISE_PAGE_CONTENT,
  type FranchisePageContent,
} from "@/lib/subpageContent";

const BRAND_OPTIONS = [
  "1. Shakespeare Middle East",
  "2. Otantik Cafe & Restaurant",
  "3. Chinese Connection",
  "4. Multi-Brand Portfolio Expansion",
];

export default function FranchiseApplicationSection({
  content = DEFAULT_FRANCHISE_PAGE_CONTENT.application,
}: {
  content?: FranchisePageContent["application"];
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await createInquiryApi({
        type: "franchise",
        name,
        email,
        phone,
        subject: `Franchise Inquiry — ${selectedBrand}`,
        message,
        meta: selectedBrand,
      });
      setName("");
      setPhone("");
      setEmail("");
      setSelectedBrand("");
      setMessage("");
      setSubmitted(true);
    } catch {
      setError("Could not submit application right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="franchise-application"
      className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-[#EFE6D5] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
            {content.badge}
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl tracking-tight text-[#1A1D24] mb-3">
            {content.titleStart}{" "}
            <span className="text-gold-dark">{content.titleHighlight}</span>
          </h2>

          <p className="text-sm text-[#4A4F5A] leading-relaxed">
            {content.subtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.12} className="rounded-2xl border border-[#C9A45C]/40 bg-white p-6 sm:p-10 shadow-[0_18px_45px_rgba(26,29,36,0.06)]">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#9A6F21] mx-auto" />
              <h3 className="font-serif text-2xl text-[#1A1D24]">
                Application Submitted
              </h3>
              <p className="text-sm text-[#4A4F5A] max-w-md mx-auto leading-relaxed">
                Thank you for your interest in partnering with Platinum
                Hospitality Management. Our franchise team will reach out
                shortly to schedule your discovery call.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-6 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-wider uppercase cursor-pointer"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 50 XXX XXXX"
                    className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                    Select Brand *
                  </label>
                  <select
                    required
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] focus:outline-none focus:border-[#9A6F21]"
                  >
                    <option value="" disabled>
                      - Select Brand -
                    </option>
                    {BRAND_OPTIONS.map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                  Message / Project Details *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your target city, venue size, investment timeline, and hospitality background..."
                  className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-[0.14em] uppercase shadow-[0_6px_22px_rgba(204,154,60,0.28)] hover:brightness-105 disabled:opacity-60 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{submitting ? "Submitting..." : content.ctaText}</span>
                <ArrowRight className="w-4 h-4 text-[#0d121c]" />
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
