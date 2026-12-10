"use client";

import { useState, type FormEvent } from "react";
import { Calendar, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { FadeIn, SlideIn } from "@/components/home/MotionPrimitives";

const OPENING_HOURS = [
  { day: "Monday", hours: "09:00 AM - 07:00 PM" },
  { day: "Tuesday", hours: "10:00 AM - 08:00 PM" },
  { day: "Wednesday", hours: "11:00 AM - 08:00 PM" },
  { day: "Thursday", hours: "11:00 AM - 09:00 PM" },
  { day: "Friday", hours: "01:00 PM - 09:00 PM" },
  { day: "Saturday", hours: "09:00 AM - 11:00 PM" },
  { day: "Sunday", hours: "01:00 PM - 07:00 PM" },
];

const VENUES = [
  "Shakespeare Middle East",
  "Otantik Café & Restaurant",
  "Chinese Connection",
  "Gibran & Co",
  "Istanbul Tantouni",
  "Shawarma King",
  "BOGO",
];

export default function HomeBookingSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="reservations"
      className="relative w-full bg-[#F3ECE0] py-16 sm:py-24 border-t border-[#C9A45C]/25"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-white text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-5">
            Hospitality Hours &amp; Reservations
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-3">
            Booking Table <span className="text-gold-dark">In Online</span>
          </h2>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto mb-4"
          />

          <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
            Reserve your table across any of our signature venues in Dubai and
            Abu Dhabi.
          </p>
        </FadeIn>

        {/* 2-Column Layout: Opening Hours + Reservation Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-7">
          {/* Left: Opening Hours */}
          <SlideIn direction="left" className="lg:col-span-5 rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <span className="w-10 h-10 rounded-xl bg-[#F5EFE2] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1A1D24]">
                    Opening Hours
                  </h3>
                  <p className="text-xs text-[#6B717E]">
                    Weekly Hospitality Schedule
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#EFE6D5]">
                {OPENING_HOURS.map(({ day, hours }) => (
                  <div
                    key={day}
                    className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-[13px]"
                  >
                    <span className="font-medium text-[#1A1D24]">{day}</span>
                    <span className="font-mono text-xs text-[#8A631D] font-medium">
                      {hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SlideIn>

          {/* Right: Book Your Table Form */}
          <SlideIn direction="right" delay={0.1} className="lg:col-span-7 rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center space-y-3 py-8">
                <CheckCircle2 className="w-12 h-12 text-[#9A6F21]" />
                <h3 className="font-serif text-2xl text-[#1A1D24]">
                  Reservation Inquiry Received
                </h3>
                <p className="text-sm text-[#4A4F5A] max-w-md leading-relaxed">
                  Thank you for booking with Platinum Hospitality. Our host team
                  will confirm your seating within 30 minutes.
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
                  Instant reservation inquiry. Our host team will confirm your
                  seating within 30 minutes.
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
                        className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-3.5 py-2.5 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+971 50 XXX XXXX"
                        className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-3.5 py-2.5 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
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
                        placeholder="name@company.com"
                        className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-3.5 py-2.5 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold tracking-wider uppercase text-[#4A4F5A] mb-1.5">
                        Select Brand Venue *
                      </label>
                      <select
                        required
                        defaultValue={VENUES[0]}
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
                      placeholder="Number of guests, preferred seating time, private dining requests, or dietary accommodations..."
                      className="w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-3.5 py-2.5 text-sm text-[#1A1D24] placeholder:text-[#8E939E] focus:outline-none focus:border-[#9A6F21]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-[0.14em] uppercase shadow-[0_6px_22px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#0d121c]" />
                    <span>Confirm Table Reservation</span>
                  </button>
                </form>
              </>
            )}
          </SlideIn>
        </div>

        {/* Direct Concierge Service Bar */}
        <FadeIn delay={0.12} className="mt-7 rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-7 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-1">
                Direct Concierge Service
              </p>
              <h3 className="font-serif text-xl text-[#1A1D24]">
                Dedicated Hospitality Assistance
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-8">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#F5EFE2] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8A631D]">
                    Phone
                  </p>
                  <a
                    href="tel:+97143608888"
                    className="text-xs sm:text-sm font-medium text-[#1A1D24] hover:text-[#8A631D] transition-colors"
                  >
                    +971 4 360 8888
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#F5EFE2] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8A631D]">
                    Email
                  </p>
                  <a
                    href="mailto:info@platinumhospitality.ae"
                    className="text-xs sm:text-sm font-medium text-[#1A1D24] hover:text-[#8A631D] transition-colors"
                  >
                    info@platinumhospitality.ae
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#F5EFE2] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8A631D]">
                    Region
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#1A1D24]">
                    United Arab Emirates
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
