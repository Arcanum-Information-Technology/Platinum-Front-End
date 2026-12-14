"use client";

import { Clock } from "lucide-react";
import { SlideIn } from "@/components/home/MotionPrimitives";

const OPENING_HOURS = [
  { day: "Monday", hours: "09:00 AM - 07:00 PM" },
  { day: "Tuesday", hours: "10:00 AM - 08:00 PM" },
  { day: "Wednesday", hours: "11:00 AM - 08:00 PM" },
  { day: "Thursday", hours: "11:00 AM - 09:00 PM" },
  { day: "Friday", hours: "01:00 PM - 09:00 PM" },
  { day: "Saturday", hours: "09:00 AM - 11:00 PM" },
  { day: "Sunday", hours: "01:00 PM - 07:00 PM" },
];

export default function OpeningHoursCard() {
  return (
    <SlideIn
      direction="left"
      className="lg:col-span-5 rounded-2xl border border-[#C9A45C]/35 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center gap-3.5 mb-6">
          <span className="w-10 h-10 rounded-xl bg-white border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
            <Clock className="w-4 h-4" />
          </span>
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#1A1D24]">
              Opening Hours
            </h3>
            <p className="text-xs text-[#6B717E]">Weekly Hospitality Schedule</p>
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
  );
}
