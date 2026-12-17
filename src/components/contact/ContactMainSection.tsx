"use client";

import Image from "next/image";
import ContactFormCard from "./ContactFormCard";
import ContactInfoColumn from "./ContactInfoColumn";
import {
  DEFAULT_CONTACT_PAGE_CONTENT,
  type ContactPageContent,
} from "@/lib/subpageContent";

export default function ContactMainSection({
  info = DEFAULT_CONTACT_PAGE_CONTENT.info,
  form = DEFAULT_CONTACT_PAGE_CONTENT.form,
}: {
  info?: ContactPageContent["info"];
  form?: ContactPageContent["form"];
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <Image
        src="/images/contact-main-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/25"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-12">
          <ContactInfoColumn content={info} />
          <ContactFormCard content={form} />
        </div>
      </div>
    </section>
  );
}
