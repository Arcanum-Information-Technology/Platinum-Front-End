"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Leaf, Settings, TrendingUp } from "lucide-react";
import {
  FadeIn,
  StaggerCard,
  StaggerContainer,
} from "@/components/home/MotionPrimitives";

const SHAKESPEARE_PILLARS = [
  {
    number: "01",
    title: "Sustainable Business Practices",
    description:
      "We integrate eco-friendly strategies to optimize energy use and reduce waste across all operations.",
    Icon: Leaf,
  },
  {
    number: "02",
    title: "Resource Optimization",
    description:
      "Leveraging technology to minimize food waste, streamline supply chains, and improve cost efficiency.",
    Icon: Settings,
  },
  {
    number: "03",
    title: "Long-Term Growth Mindset",
    description:
      "We focus on building scalable, future-ready solutions that foster sustainability and profitability.",
    Icon: TrendingUp,
  },
];

const OTHER_BRANDS = [
  {
    id: "otantik",
    name: "Otantik Café & Restaurant",
    category: "Levantine & Grill",
    photo: "/images/brand-otantik.jpg",
    logo: "/images/brand-otantik-logo.jpg",
    href: "https://otantik.ae/",
    description:
      "Serving authentic Turkish-Mediterranean cuisine in a warm setting with charcoal-grilled flavors and mezze traditions.",
  },
  {
    id: "chinese-connection",
    name: "Chinese Connection",
    category: "Contemporary Asian",
    photo: "/images/brand-chinese.jpg",
    logo: "/images/brand-chinese-logo.jpg",
    href: "https://chineseconnection.ae/",
    description:
      "Redefining Chinese cuisine in the UAE since 2000 with bold wok-fired dishes and authentic culinary heritage.",
  },
  {
    id: "gibran",
    name: "Gibran & Co",
    category: "Artisanal Lebanese",
    photo: "/images/brand-gibran.jpg",
    logo: "/images/brand-gibran-logo.jpg",
    href: "https://gibranandco.ae/",
    description:
      "A contemporary culinary house rooted in Lebanese traditions, fresh coastal ingredients, and refined table craft.",
  },
  {
    id: "istanbul-tantouni",
    name: "Istanbul Tantouni",
    category: "Authentic Turkish",
    photo: "/images/brand-istanbul-food.jpg",
    logo: "/images/brand-istanbul-v2.jpg",
    href: "https://www.instagram.com/istanbul_tantouni?hvrq=Mmg4aTFhY29qM3Fr&utm_source=qr",
    description:
      "Experience the rich heritage of Turkish cooking — freshly seared tantouni wraps bursting with spiced flavor.",
  },
  {
    id: "shawarma-king",
    name: "Shawarma King",
    category: "Gourmet Street Craft",
    photo: "/images/brand-shawarma-food.jpg",
    logo: "/images/brand-shawarma.jpg",
    href: "https://www.instagram.com/shawarma_king_uae?lqvp=MWYwNXNuM2gxOWgyMg%3D%3D&utm_source=qr",
    description:
      "Preparing fresh, authentic shawarma crafted with marinated meats, house-made garlic sauces, and consistent quality.",
  },
  {
    id: "bogo",
    name: "BOGO",
    category: "Signature Smash Burgers",
    photo: "/images/brand-bogo-food.jpg",
    logo: "/images/brand-bogo.jpg",
    href: "https://www.instagram.com/bogo_uae?knvt=MWc4dzFqbmEwNG45Mw%3D%3D&utm_source=qr",
    description:
      "An Abu Dhabi-born brand bringing everyday comfort favorites to the table — fresh, generous smash burgers paired with unbeatable buy-one-get-one value.",
  },
];

export default function BrandsPortfolioSection() {
  return (
    <>
      {/* Shakespeare — About Shakespeare Spotlight */}
      <section
        id="shakespeare"
        className="scroll-mt-24 relative w-full bg-[#FAF6EE] py-16 sm:py-22 border-t border-[#C9A45C]/25 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* Left: Framed Brand Image + Logo Badge */}
            <FadeIn className="lg:col-span-6 relative">
              <div className="relative rounded-2xl border-2 border-[#D4AF63]/45 bg-white p-2 shadow-[0_24px_65px_rgba(140,98,24,0.12)]">
                <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden bg-[#0B0D12]">
                  <Image
                    src="/images/brand-shakespeare.jpg"
                    alt="Shakespeare vintage café and restaurant interior"
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 right-6 w-20 h-20 rounded-xl border border-[#D4AF63]/50 bg-white p-2 shadow-lg flex items-center justify-center">
                  <Image
                    src="/images/brand-shakespeare-logo.jpg"
                    alt="Shakespeare logo"
                    width={72}
                    height={72}
                    unoptimized
                    className="object-contain"
                  />
                </div>
              </div>
            </FadeIn>

            {/* Right: About Shakespeare */}
            <FadeIn className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-3.5">
                <span className="w-8 h-px bg-[#B38728]/75" />
                <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#9A6F21]">
                  Shakespeare &bull; Victorian Café &amp; Bistro
                </span>
              </div>

              <h2 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[42px] tracking-tight leading-[1.12] mb-4">
                <span className="text-[#1A1D24]">About </span>
                <span className="text-gold-dark">Shakespeare</span>
              </h2>

              <p className="text-sm sm:text-[15px] text-[#4A4F5A] leading-relaxed mb-6">
                A nostalgic, ornate culinary haven celebrating heritage tea
                rituals, artisanal pastries, and grand Victorian dining. Under
                Platinum Hospitality, Shakespeare pairs timeless guest charm
                with disciplined, sustainable operations built for long-term
                excellence.
              </p>

              <a
                href="https://shakespeare.ae/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-[#0d121c] text-xs font-semibold tracking-wide shadow-[0_6px_24px_rgba(228,186,100,0.28)] hover:brightness-105 transition-all"
              >
                <span>Visit Shakespeare</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0d121c]" />
              </a>
            </FadeIn>
          </div>

          {/* Shakespeare Operational & Sustainability Pillars */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 sm:mt-16">
            {SHAKESPEARE_PILLARS.map(({ number, title, description, Icon }) => (
              <StaggerCard
                key={number}
                className="relative rounded-2xl border border-[#C9A45C]/40 bg-white px-6 py-7 shadow-sm hover:border-[#B38728]/75 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#FAF6EE] border border-[#D4AF63]/50 flex items-center justify-center">
                    <Icon
                      className="w-5 h-5 text-[#9A6F21]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9A6F21]">
                    {number}
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-[19px] text-[#1A1D24] mb-2">
                  {title}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#4A4F5A] leading-relaxed">
                  {description}
                </p>
              </StaggerCard>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Remaining Portfolio Brands */}
      <section className="w-full bg-[#F5EFE2] py-16 sm:py-20 border-t border-[#C9A45C]/25">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <FadeIn className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#9A6F21] block mb-2.5">
              Culinary Portfolio
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl text-[#1A1D24]">
              Explore Our Other Brands
            </h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {OTHER_BRANDS.map((brand) => (
              <StaggerCard
                key={brand.name}
                id={brand.id}
                className="scroll-mt-24 group rounded-2xl overflow-hidden border border-[#C9A45C]/35 bg-white shadow-sm hover:border-[#B38728]/75 hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0D12]">
                  <Image
                    src={brand.photo}
                    alt={brand.name}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#9A6F21]">
                      {brand.category}
                    </span>
                    <h3 className="font-serif text-xl text-[#1A1D24] mt-1 mb-2">
                      {brand.name}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#4A4F5A] leading-relaxed mb-5">
                      {brand.description}
                    </p>
                  </div>
                  <Link
                    href={`/brands/${brand.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A631D] hover:text-[#6E4D12] transition-colors"
                  >
                    <span>About {brand.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerCard>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
