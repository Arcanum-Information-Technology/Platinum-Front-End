"use client";

import {
  Building2,
  CheckCircle2,
  Landmark,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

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
    <section className="relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#C9A45C]/45 bg-white text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8A631D] mb-4">
            Our Catering Divisions
          </span>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#1A1D24] mb-3">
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

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Corporate Catering (Private Establishments + Government) */}
          <StaggerCard className="lg:col-span-7 rounded-2xl border border-[#C9A45C]/40 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between">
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
                  <div
                    key={title}
                    className="rounded-xl border border-[#EFE6D5] bg-[#FAF6EE] p-4"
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
                  </div>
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
          </StaggerCard>

          {/* Private Catering */}
          <StaggerCard className="lg:col-span-5 rounded-2xl border border-[#C9A45C]/40 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between">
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

              <div className="rounded-xl border border-[#EFE6D5] bg-[#FAF6EE] p-4 mb-6">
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
              </div>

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
          </StaggerCard>
        </StaggerContainer>
      </div>
    </section>
  );
}
