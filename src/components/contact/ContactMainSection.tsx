"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { SlideIn } from "@/components/home/MotionPrimitives";

export default function ContactMainSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-12">
          {/* Left: Corporate Details & Social Media */}
          <SlideIn direction="left" className="lg:col-span-5 space-y-7">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full border border-[#C9A45C]/45 bg-[#EFE6D5] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
                Business &amp; Partnership Enquiries
              </span>

              <h2 className="font-serif font-bold text-3xl sm:text-4xl leading-[1.15] tracking-tight text-[#1A1D24] mb-4">
                Connect Directly With Our{" "}
                <span className="text-gold-dark">Corporate Team</span>
              </h2>



              <p className="text-sm text-[#4A4F5A] leading-relaxed">
                Connect with Platinum Hospitality Management for franchise
                opportunities, brand partnerships, and hospitality management
                solutions. Our team is ready to assist you with strategic
                guidance and collaboration discussions.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-[#C9A45C]/35 bg-white p-4 shadow-sm flex items-center gap-4">
                <span className="w-10 h-10 rounded-lg bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8A631D]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[#1A1D24] mt-0.5">
                    United Arab Emirates
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#C9A45C]/35 bg-white p-4 shadow-sm flex items-center gap-4">
                <span className="w-10 h-10 rounded-lg bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8A631D]">
                    Phone
                  </p>
                  <a
                    href="tel:+97143608888"
                    className="text-sm font-medium text-[#1A1D24] hover:text-[#8A631D] transition-colors mt-0.5 block"
                  >
                    +971 4 360 8888
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-[#C9A45C]/35 bg-white p-4 shadow-sm flex items-center gap-4">
                <span className="w-10 h-10 rounded-lg bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8A631D]">
                    Email
                  </p>
                  <a
                    href="mailto:info@platinumhospitality.ae"
                    className="text-sm font-medium text-[#1A1D24] hover:text-[#8A631D] transition-colors mt-0.5 block"
                  >
                    info@platinumhospitality.ae
                  </a>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-3">
                Our Social Media
              </p>
              <div className="flex items-center gap-2.5">
                {[
                  { label: "Facebook", symbol: "f" },
                  { label: "Instagram", symbol: "IG" },
                  { label: "LinkedIn", symbol: "in" },
                  { label: "X", symbol: "𝕏" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#contact-form"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full border border-[#C9A45C]/45 bg-white flex items-center justify-center text-xs font-semibold text-[#1A1D24] hover:border-[#9A6F21] hover:text-[#8A631D] transition-colors shadow-sm"
                  >
                    {social.symbol}
                  </a>
                ))}
              </div>
            </div>
          </SlideIn>

          {/* Right: Send Us A Message Form */}
          <SlideIn
            direction="right"
            delay={0.1}
            className="lg:col-span-7 rounded-2xl border border-[#C9A45C]/40 bg-white p-6 sm:p-9 shadow-[0_18px_45px_rgba(26,29,36,0.06)]"
          >
            <div id="contact-form">
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#9A6F21] mx-auto" />
                  <h3 className="font-serif text-2xl text-[#1A1D24]">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-[#4A4F5A] max-w-md mx-auto leading-relaxed">
                    Thank you for contacting Platinum Hospitality Management. Our
                    partnerships desk will respond promptly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-6 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-wider uppercase cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-serif text-2xl font-bold text-[#1A1D24] mb-1.5">
                    Send Us A Message
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5C6270] mb-6">
                    Fill out the inquiry form below and our partnerships desk will
                    respond promptly.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Your Full Name"
                          className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                          Email *
                        </label>
                        <input
                          required
                          type="email"
                          placeholder="name@company.com"
                          className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                          Subject *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Partnership / Enquiry Subject"
                          className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+971 50 XXX XXXX"
                          className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                        Message (Optional)
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us about your inquiry or partnership vision..."
                        className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-[0.14em] uppercase shadow-[0_6px_22px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <ArrowRight className="w-4 h-4 text-[#0d121c]" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
