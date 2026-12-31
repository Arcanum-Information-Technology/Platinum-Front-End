"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";
import { FormSubmittedNotice } from "@/components/ui/FormSubmittedNotice";
import { createInquiryApi } from "@/lib/api";

const CATERING_CATEGORIES = [
  "Corporate Catering — Private Establishment",
  "Corporate Catering — Government / Public Sector",
  "Private Catering — Wedding / Celebration / VIP Dining",
];

const INPUT_CLASS =
  "w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]";

export default function CateringInquirySection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(CATERING_CATEGORIES[0]);
  const [guestCount, setGuestCount] = useState("");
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
        type: "catering",
        name,
        email,
        phone,
        subject: `Catering Proposal: ${category}`,
        message,
        meta: guestCount
          ? `${category} • ${guestCount} guests`
          : category,
      });
      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setGuestCount("");
      setMessage("");
    } catch (err) {
      setError((err as Error).message || "Could not submit catering inquiry");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="catering-inquiry"
      className="relative w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden"
    >
      <Image
        src="/images/catering/services-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,164,92,0.14),_transparent_70%)]"
      />
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              Request A Proposal
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-3">
            Plan Your <span className="text-gold-dark">Catering Event</span>
          </h2>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto mb-4"
          />

          <p className="text-sm text-[#4A4F5A] leading-relaxed mb-5">
            Share your event requirements and our catering specialists will
            prepare a tailored menu and hospitality proposal.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium text-[#7A591D]">
            <span>24-Hour Proposal Turnaround</span>
            <span aria-hidden="true" className="text-[#C9A45C]">&bull;</span>
            <span>Dedicated Event Director</span>
            <span aria-hidden="true" className="text-[#C9A45C]">&bull;</span>
            <span>UAE-Wide Coverage</span>
          </div>
        </FadeIn>

        <FadeIn
          delay={0.1}
          className="relative rounded-2xl border border-[#C9A45C]/45 bg-white p-6 sm:p-10 shadow-[0_22px_55px_rgba(140,98,24,0.09)] overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF63]/80 to-transparent"
          />
          {submitted ? (
            <FormSubmittedNotice
              title="Catering Inquiry Received"
              description="Thank you for reaching out to Platinum Hospitality Catering. Our events team will contact you shortly with a custom proposal."
              buttonLabel="Submit Another Request"
              onReset={() => setSubmitted(false)}
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                    Full Name / Organization *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name or Organization"
                    className={INPUT_CLASS}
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
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organization.ae"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                    Catering Service Type *
                  </label>
                  <select
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    {CATERING_CATEGORIES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                  Estimated Guest Count &amp; Date
                </label>
                <input
                  type="text"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  placeholder="e.g. 150 guests • Next month in Abu Dhabi"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                  Event Details &amp; Menu Preferences *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your venue, cuisine preferences, service style (buffet, plated, live stations), or protocol requirements..."
                  className={INPUT_CLASS}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-[0.14em] uppercase shadow-[0_6px_22px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span>
                  {submitting ? "Submitting..." : "Request Catering Proposal"}
                </span>
                <ArrowRight className="w-4 h-4 text-[#0d121c]" />
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
