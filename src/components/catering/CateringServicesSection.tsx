"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Landmark,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { FadeIn } from "@/components/home/MotionPrimitives";

const CORPORATE_SEGMENTS = [
  {
    icon: Building2,
    title: "Private Establishments",
    description:
      "Tailored hospitality for corporate headquarters, boardrooms, product launches, annual galas, and executive conferences.",
  },
  {
    icon: Landmark,
    title: "Government & Public Sector",
    description:
      "Protocol-compliant catering for ministries, diplomatic receptions, official summits, and national institutional events.",
  },
];

const CORPORATE_FEATURES = [
  "Protocol-trained hospitality & banquet service teams",
  "Scalable menus for 20 to 2,000+ delegates and guests",
  "Turnkey logistics, tableware & on-site culinary execution",
];

const PRIVATE_FEATURES = [
  "Private chef experiences & live culinary stations",
  "Bespoke multi-course menus for weddings & villa receptions",
  "Dedicated butler service, custom presentation & florals",
  "Dietary-tailored fine dining crafted around your occasion",
];

export default function CateringServicesSection() {
  return (
    <section
      id="catering-services"
      className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden"
    >
      <Image
        src="/images/catering/services-bg.jpg"
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF6EE]/65 via-[#FAF6EE]/35 to-[#FAF6EE]/75"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#B38728]/70" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#8A631D]">
              Our Catering Divisions
            </span>
            <span className="w-8 h-px bg-[#B38728]/70" />
          </div>

          <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-3">
            Corporate &amp;{" "}
            <span className="text-gold-dark">Private Catering</span>
          </h2>

          <span
            aria-hidden="true"
            className="block w-14 h-px bg-gradient-to-r from-transparent via-[#B38728] to-transparent mx-auto mb-4"
          />

          <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed">
            Whether hosting an official government delegation, a corporate
            summit, or an intimate private celebration, our culinary teams
            deliver seamless execution and refined taste.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Corporate Catering (Private Establishments + Government) */}
          <motion.div
            initial={{ opacity: 0, x: -32, y: 18 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="relative lg:col-span-7 rounded-2xl border border-[#C9A45C]/45 bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-[0_20px_50px_rgba(140,98,24,0.08)] hover:border-[#B38728]/75 hover:shadow-[0_26px_60px_rgba(140,98,24,0.14)] transition-[border-color,box-shadow] duration-300 flex flex-col justify-between overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF63]/75 to-transparent"
            />
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                    <Building2 className="w-5 h-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D]">
                      01 &bull; Institutional &amp; Business
                    </p>
                    <h3 className="font-serif text-2xl text-[#1A1D24]">
                      Corporate Catering Services
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#4A4F5A] leading-relaxed mb-6">
                Comprehensive event and daily hospitality programs designed for
                both{" "}
                <strong className="font-semibold text-[#1A1D24]">
                  private establishments
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-[#1A1D24]">
                  government institutions
                </strong>
                , backed by Platinum Hospitality&apos;s operational standards.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {CORPORATE_SEGMENTS.map(({ icon: Icon, title, description }) => (
                  <motion.div
                    key={title}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-xl border border-[#EFE6D5] bg-[#FAF6EE] p-4 hover:border-[#C9A45C]/60 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon className="w-4 h-4 text-[#9A6F21] shrink-0" />
                      <h4 className="font-serif text-base font-semibold text-[#1A1D24]">
                        {title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#4A4F5A] leading-relaxed">
                      {description}
                    </p>
                  </motion.div>
                ))}
              </div>

              <ul className="space-y-2.5">
                {CORPORATE_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#2C313A]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#9A6F21] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[#EFE6D5]">
              <a
                href="#catering-inquiry"
                className="group inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#9A6F21] hover:text-[#1A1D24] transition-colors"
              >
                <span>Request Corporate Proposal</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Private Catering */}
          <motion.div
            initial={{ opacity: 0, x: 32, y: 18 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="relative lg:col-span-5 rounded-2xl border border-[#C9A45C]/45 bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-[0_20px_50px_rgba(140,98,24,0.08)] hover:border-[#B38728]/75 hover:shadow-[0_26px_60px_rgba(140,98,24,0.14)] transition-[border-color,box-shadow] duration-300 flex flex-col justify-between overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF63]/75 to-transparent"
            />
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-11 h-11 rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/40 flex items-center justify-center text-[#9A6F21] shrink-0">
                  <Sparkles className="w-5 h-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D]">
                    02 &bull; Bespoke Celebrations
                  </p>
                  <h3 className="font-serif text-2xl text-[#1A1D24]">
                    Private Catering Services
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#4A4F5A] leading-relaxed mb-6">
                Bespoke culinary artistry for weddings, private villa dinners,
                milestone celebrations, and VIP family gatherings—bringing
                restaurant-grade craftsmanship directly to your table.
              </p>

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="rounded-xl border border-[#EFE6D5] bg-[#FAF6EE] p-4 mb-6 hover:border-[#C9A45C]/60 transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <UtensilsCrossed className="w-4 h-4 text-[#9A6F21] shrink-0" />
                  <h4 className="font-serif text-base font-semibold text-[#1A1D24]">
                    Curated Multi-Brand Menus
                  </h4>
                </div>
                <p className="text-xs text-[#4A4F5A] leading-relaxed">
                  Draw from our signature culinary houses—Victorian patisserie,
                  Levantine charcoal grills, artisanal Lebanese mezze, and
                  contemporary Asian specialties.
                </p>
              </motion.div>

              <ul className="space-y-2.5">
                {PRIVATE_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#2C313A]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#9A6F21] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[#EFE6D5]">
              <a
                href="#catering-inquiry"
                className="group inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#9A6F21] hover:text-[#1A1D24] transition-colors"
              >
                <span>Plan Your Private Event</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
