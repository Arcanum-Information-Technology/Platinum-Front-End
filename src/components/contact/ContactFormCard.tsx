"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SlideIn } from "@/components/home/MotionPrimitives";
import { createInquiryApi } from "@/lib/api";
import {
  DEFAULT_CONTACT_PAGE_CONTENT,
  type ContactPageContent,
} from "@/lib/subpageContent";

const INPUT_CLASS =
  "w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]";

export default function ContactFormCard({
  content = DEFAULT_CONTACT_PAGE_CONTENT.form,
}: {
  content?: ContactPageContent["form"];
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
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
        type: "contact",
        name,
        email,
        phone,
        subject,
        message: message || "(No additional message)",
        meta: "Contact Page",
      });
      setName("");
      setEmail("");
      setSubject("");
      setPhone("");
      setMessage("");
      setSubmitted(true);
    } catch {
      setError("Could not send message right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SlideIn
      direction="right"
      delay={0.1}
      className="lg:col-span-7 -mx-5 sm:mx-0 rounded-none sm:rounded-2xl border-y sm:border border-[#C9A45C]/40 bg-white p-5 sm:p-9 shadow-[0_18px_45px_rgba(26,29,36,0.06)]"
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
              {content.title}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#5C6270] mb-6">
              {content.subtitle}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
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
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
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
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your inquiry or partnership vision..."
                  className={INPUT_CLASS}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-[0.14em] uppercase shadow-[0_6px_22px_rgba(204,154,60,0.28)] hover:brightness-105 disabled:opacity-60 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{submitting ? "Sending..." : content.ctaText}</span>
                <ArrowRight className="w-4 h-4 text-[#0d121c]" />
              </button>
            </form>
          </>
        )}
      </div>
    </SlideIn>
  );
}
