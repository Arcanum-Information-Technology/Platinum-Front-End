import Image from "next/image";

export default function AboutLeadershipHeritage() {
  return (
    <section className="relative w-full bg-[#F3ECE0] py-16 sm:py-22 border-t border-[#C9A45C]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left: Leadership Heritage & Executive Vision */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="w-8 h-px bg-[#B38728]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8A631D]">
                Leadership Heritage
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#1A1D24] mb-5">
              Platinum Hospitality{" "}
              <span className="text-gold-dark">Management</span>
            </h2>

            <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed mb-7">
              Platinum Hospitality Management is a UAE-based food and beverage
              management company dedicated to creating, operating, and elevating
              exceptional dining concepts. As a trusted partner in the
              hospitality industry, we specialize in delivering refined culinary
              experiences supported by strong operational expertise and
              sustainable growth strategies.
            </p>

            {/* Executive Vision Card */}
            <div className="rounded-2xl border border-[#C9A45C]/40 bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#D4AF63] text-[#141821] font-serif font-bold text-sm tracking-wider flex items-center justify-center shrink-0">
                  PH
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A631D]">
                    Executive Vision
                  </p>
                  <p className="text-[11px] font-medium tracking-wider uppercase text-[#5C6270] mt-0.5">
                    CEO &amp; Founder · Platinum Hospitality
                  </p>
                </div>
              </div>

              <blockquote className="font-serif italic text-base sm:text-lg text-[#1A1D24] leading-relaxed">
                &ldquo;We believe hospitality goes beyond food. It&apos;s about
                consistency, experience, and long-term value — delivered through
                thoughtful management and refined execution.&rdquo;
              </blockquote>
            </div>
          </div>

          {/* Right: Artisanal Panini Framed Image */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#C9A45C]/35 bg-white p-2.5 shadow-[0_20px_50px_rgba(26,29,36,0.08)]">
              <div className="relative aspect-[4/3.6] w-full rounded-xl overflow-hidden">
                <Image
                  src="/images/company-overview-art.jpg"
                  alt="Artisanal Panini with spinach leaves, tomatoes and melted cheese"
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0D1119]/90 via-[#0D1119]/45 to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#121620]/85 backdrop-blur-md border border-white/15 px-4 py-2.5">
                  <p className="font-serif text-xs sm:text-[13px] text-[#FAF6EE]">
                    Artisanal Panini with spinach leaves, tomatoes &amp; melted
                    cheese
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
