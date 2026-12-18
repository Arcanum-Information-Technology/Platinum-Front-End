"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Calendar, PauseCircle } from "lucide-react";
import { FormSubmittedNotice } from "@/components/ui/FormSubmittedNotice";
import { SlideIn } from "@/components/home/MotionPrimitives";
import { createBookingApi, fetchCorporateProfile } from "@/lib/api";
import {
  BOOKING_VENUES,
  SLUG_TO_VENUE,
  VENUE_TO_SLUG,
} from "./bookingConstants";

const INPUT_CLASS =
  "w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-3.5 py-2.5 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]";

export default function BookingFormCard() {
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [selectedVenue, setSelectedVenue] = useState(BOOKING_VENUES[0]);
  const [specialRequest, setSpecialRequest] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [bookingsPaused, setBookingsPaused] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const venueSlug = params.get("venue");
    if (venueSlug && SLUG_TO_VENUE[venueSlug]) {
      setSelectedVenue(SLUG_TO_VENUE[venueSlug]);
    }
    fetchCorporateProfile().then((p) => {
      if (p && !p.isLiveAcceptingBookings) setBookingsPaused(true);
    });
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
    } catch (err) {
      setError(
        (err as Error).message ||
          "Could not submit reservation right now. Please try again."
      );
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
      {bookingsPaused ? (
        <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center space-y-3 py-8">
          <PauseCircle className="w-12 h-12 text-amber-600" />
          <h3 className="font-serif text-2xl text-[#1A1D24]">
            Online Reservations Paused
          </h3>
          <p className="text-sm text-[#4A4F5A] max-w-md leading-relaxed">
            Online table bookings are temporarily paused. Please reach out to
            our direct concierge line or email for immediate assistance.
          </p>
        </div>
      ) : submitted ? (
        <FormSubmittedNotice
          title="Reservation Inquiry Received"
          description="Thank you for booking with Platinum Hospitality. Our host team will confirm your seating within 30 minutes."
          buttonLabel="Make Another Reservation"
          onReset={() => setSubmitted(false)}
          className="h-full min-h-[340px] flex flex-col items-center justify-center text-center space-y-3 py-8"
        />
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
                  {BOOKING_VENUES.map((venue) => (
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
