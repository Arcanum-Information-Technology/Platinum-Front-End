"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Calendar, CheckCircle2 } from "lucide-react";
import { SlideIn } from "@/components/home/MotionPrimitives";
import { createBookingApi } from "@/lib/api";

const VENUES = [
  "Shakespeare Middle East",
  "Otantik Café & Restaurant",
  "Chinese Connection",
  "Gibran & Co",
  "Istanbul Tantouni",
  "Shawarma King",
  "BOGO",
];

const SLUG_TO_VENUE: Record<string, string> = {
  shakespeare: "Shakespeare Middle East",
  otantik: "Otantik Café & Restaurant",
  "chinese-connection": "Chinese Connection",
  gibran: "Gibran & Co",
  "istanbul-tantouni": "Istanbul Tantouni",
  "shawarma-king": "Shawarma King",
  bogo: "BOGO",
};

const VENUE_TO_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(SLUG_TO_VENUE).map(([slug, name]) => [name, slug])
);

const INPUT_CLASS =
  "w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-3.5 py-2.5 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]";

export default function BookingFormCard() {
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [selectedVenue, setSelectedVenue] = useState(VENUES[0]);
  const [specialRequest, setSpecialRequest] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const venueSlug = params.get("venue");
    if (venueSlug && SLUG_TO_VENUE[venueSlug]) {
      setSelectedVenue(SLUG_TO_VENUE[venueSlug]);
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await createBookingApi({
        guestName,
        guestEmail,
        guestPhone,
        brandSlug: VENUE_TO_SLUG[selectedVenue] ?? "shakespeare",
        specialRequest: specialRequest || undefined,
      });
      setGuestName("");
      setGuestPhone("");
      setGuestEmail("");
      setSpecialRequest("");
      setSubmitted(true);
    } catch {
      setError("Could not submit reservation right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SlideIn
      direction="right"
      delay={0.1}
      className="lg:col-span-7 rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-8 shadow-sm"
    >
      {submitted ? (
        <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center space-y-3 py-8">
          <CheckCircle2 className="w-12 h-12 text-[#9A6F21]" />
          <h3 className="font-serif text-2xl text-[#1A1D24]">
            Reservation Inquiry Received
          </h3>
          <p className="text-sm text-[#4A4F5A] max-w-md leading-relaxed">
            Thank you for booking with Platinum Hospitality. Our host team will
            confirm your seating within 30 minutes.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-2 px-6 py-2.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-wider uppercase cursor-pointer"
          >
            Make Another Reservation
          </button>
        </div>
      ) : (
        <>
          <h3 className="font-serif text-2xl font-semibold text-[#1A1D24] mb-1.5">
            Book Your Table
          </h3>
          <p className="text-xs text-[#5C6270] mb-6">
            Instant reservation inquiry. Our host team will confirm your seating
            within 30 minutes.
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
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Your Full Name"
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
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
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
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="name@company.com"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                  Select Brand Venue *
                </label>
                <select
                  required
                  value={selectedVenue}
                  onChange={(e) => setSelectedVenue(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-3.5 py-2.5 text-sm text-[#1A1D24] focus:outline-none focus:border-[#9A6F21]"
                >
                  {VENUES.map((venue) => (
                    <option key={venue} value={venue}>
                      {venue}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                More Information / Seating Preferences
              </label>
              <textarea
                rows={3}
                value={specialRequest}
                onChange={(e) => setSpecialRequest(e.target.value)}
                placeholder="Number of guests, preferred seating time, private dining requests, or dietary accommodations..."
                className={INPUT_CLASS}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-[0.14em] uppercase shadow-[0_6px_22px_rgba(204,154,60,0.28)] hover:brightness-105 disabled:opacity-60 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#0d121c]" />
              <span>
                {submitting ? "Submitting..." : "Confirm Table Reservation"}
              </span>
            </button>
          </form>
        </>
      )}
    </SlideIn>
  );
}
