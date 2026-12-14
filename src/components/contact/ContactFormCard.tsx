"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SlideIn } from "@/components/home/MotionPrimitives";

const INPUT_CLASS =
  "w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]";

export default function ContactFormCard() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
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
                    className={INPUT_CLASS}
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
                    className={INPUT_CLASS}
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
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+971 50 XXX XXXX"
                    className={INPUT_CLASS}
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
                  className={INPUT_CLASS}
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
  );
}
