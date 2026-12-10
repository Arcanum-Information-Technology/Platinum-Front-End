import { Quote } from "lucide-react";

export default function HomePhilosophySection() {
  return (
    <section
      id="core-philosophy"
      className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-[#EFE6D5] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-5">
          Our Core Philosophy
        </span>

        <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-4">
          Where Hospitality Goes{" "}
          <span className="text-gold-dark">Beyond Food</span>
        </h2>

        <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed max-w-2xl mx-auto mb-10">
          We believe hospitality goes beyond food. It&apos;s about consistency,
          experience, and long-term value — delivered through thoughtful
          management and refined execution.
        </p>

        <div className="rounded-2xl border border-[#C9A45C]/40 bg-white px-6 py-10 sm:px-12 sm:py-12 shadow-[0_18px_45px_rgba(26,29,36,0.06)]">
          <div className="w-12 h-12 rounded-full bg-[#D4AF63] text-[#141821] flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Quote className="w-5 h-5 fill-current" />
          </div>

          <blockquote className="font-serif italic text-lg sm:text-2xl text-[#1A1D24] leading-relaxed max-w-2xl mx-auto mb-7">
            &ldquo;Great hospitality is built on consistency, strong systems,
            and a clear long-term vision. Our focus is on creating brands that
            perform sustainably while delivering memorable guest
            experiences.&rdquo;
          </blockquote>

          <span
            aria-hidden="true"
            className="block w-16 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto mb-4"
          />

          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
            Platinum Hospitality Management Leadership
          </p>
        </div>
      </div>
    </section>
  );
}
