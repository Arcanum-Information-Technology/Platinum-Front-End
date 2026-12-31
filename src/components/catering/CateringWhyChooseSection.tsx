"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeIn, SlideIn } from "@/components/home/MotionPrimitives";

const COMMITMENT_BLOCKS = [
  {
    num: "01",
    title: "We Listen First.",
    description:
      "Your vision, occasion and requirements shape the catering experience we create for you.",
  },
  {
    num: "02",
    title: "Excellence on Every Plate.",
    description:
      "Distinctive culinary expertise, thoughtfully curated menus and refined presentation.",
  },
  {
    num: "03",
    title: "Every Guest Matters.",
    description:
      "Thoughtful menu selections and attentive hospitality designed around your guests.",
  },
  {
    num: "04",
    title: "Host with Confidence.",
    description:
      "Focus on your guests while our team takes care of the hospitality details.",
  },
];

export default function CateringWhyChooseSection() {
  return (
    <section className="relative w-full bg-[#FAF6EE] text-[#1A1D24] py-18 sm:py-24 border-t border-[#C9A45C]/25 overflow-hidden">
      <Image
        src="/images/catering/services-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FAF6EE]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,164,92,0.12),_transparent_65%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Left: Editorial Header, 4 Numbered Commitment Blocks & CTA */}
          <div className="lg:col-span-6">
            <FadeIn>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#B38728]/80" />
                <span className="text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[#8A631D]">
                  The Confidence of Choosing PHM
                </span>
              </div>

              <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[44px] tracking-tight leading-[1.08] text-[#1A1D24] mb-4">
                Your Occasion.{" "}
                <span className="text-gold-dark">Our Commitment.</span>
              </h2>

              <p className="text-[15px] sm:text-base text-[#2C313A] leading-relaxed mb-10 max-w-lg">
                Enjoy the moments that matter, knowing the details are
                thoughtfully considered.
              </p>
            </FadeIn>

            <div className="border-t border-[#C9A45C]/30">
              {COMMITMENT_BLOCKS.map(({ num, title, description }, idx) => (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.9,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="py-5 border-b border-[#C9A45C]/25 flex items-baseline gap-5"
                >
                  <span className="font-serif text-lg sm:text-xl text-[#9A6F21] shrink-0 w-7">
                    {num}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl sm:text-[22px] font-normal text-[#1A1D24] leading-snug mb-1.5">
                      {title}
                    </h3>
                    <p className="text-sm text-[#373D48] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <FadeIn delay={0.2} className="mt-9">
              <a
                href="#catering-inquiry"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-[0.12em] uppercase shadow-[0_6px_24px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all"
              >
                <span>Let&apos;s Plan Your Event</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0d121c] group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </FadeIn>
          </div>

          {/* Right: Editorial Hospitality Photography */}
          <SlideIn direction="right" className="lg:col-span-6">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="border border-[#C9A45C]/45 bg-[#FAF6EE] p-2"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#14161D]">
                <Image
                  src="/assets/JGE/phm113.png"
                  alt="Platinum Hospitality staff preparing evening beverage service"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
            </motion.div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
