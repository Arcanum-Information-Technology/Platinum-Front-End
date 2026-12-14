"use client";

import ContactFormCard from "./ContactFormCard";
import ContactInfoColumn from "./ContactInfoColumn";

export default function ContactMainSection() {
  return (
    <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-12">
          <ContactInfoColumn />
          <ContactFormCard />
        </div>
      </div>
    </section>
  );
}
