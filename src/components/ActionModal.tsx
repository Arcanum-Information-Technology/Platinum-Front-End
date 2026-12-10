"use client";

import { useState, type FormEvent } from "react";
import { X, CheckCircle2, Sparkles, UtensilsCrossed } from "lucide-react";
import type { ModalMode } from "./Navbar";

interface ActionModalProps {
  mode: ModalMode;
  onClose: () => void;
}

export default function ActionModal({ mode, onClose }: ActionModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const isCatering = mode === "catering";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-[#162A50]/95 border border-[#d4af63]/40 shadow-[0_24px_80px_rgba(0,0,0,0.85)] p-6 sm:p-7 text-white">
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-11 h-11 text-[#e4ba64] mx-auto" />
            <h3 className="font-serif text-2xl text-[#fce8b2]">
              {isCatering ? "Catering Request Received" : "Enquiry Submitted"}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Thank you for contacting Platinum Hospitality. Our UAE management
              team will respond within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-2 px-6 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-wider uppercase cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2.5 mb-2">
              {isCatering ? (
                <UtensilsCrossed className="w-5 h-5 text-[#e4ba64]" />
              ) : (
                <Sparkles className="w-5 h-5 text-[#e4ba64]" />
              )}
              <h2 className="font-serif text-2xl text-[#fce8b2]">
                {isCatering ? "Our Catering Services" : "Enquire Now"}
              </h2>
            </div>
            <p className="text-xs text-slate-300/90 mb-5">
              {isCatering
                ? "Bespoke culinary experiences for corporate galas, private events, and luxury gatherings across the UAE."
                : "Connect with our strategic F&B management, franchise, and brand development team."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Tariq Al Mansoor"
                  className="w-full rounded-xl bg-[#132445]/90 border border-[#d4af63]/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f3d082]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="name@company.ae"
                    className="w-full rounded-xl bg-[#132445]/90 border border-[#d4af63]/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f3d082]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                    {isCatering ? "Estimated Guests" : "Phone / Emirate"}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder={isCatering ? "e.g. 150" : "Dubai, UAE"}
                    className="w-full rounded-xl bg-[#132445]/90 border border-[#d4af63]/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f3d082]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                  {isCatering ? "Event Details" : "Area of Interest"}
                </label>
                <textarea
                  rows={3}
                  placeholder={
                    isCatering
                      ? "Tell us about your event date, venue, and preferred cuisine..."
                      : "F&B Management, Franchise, Catering, or Brand Development..."
                  }
                  className="w-full rounded-xl bg-[#132445]/90 border border-[#d4af63]/30 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f3d082]"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-[0.14em] uppercase shadow-[0_0_24px_rgba(228,186,100,0.3)] hover:brightness-105 transition-all cursor-pointer"
              >
                {isCatering ? "Request Catering Proposal" : "Send Enquiry"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
