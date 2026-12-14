export interface BrandPillar {
  number: string;
  title: string;
  description: string;
  icon: "leaf" | "settings" | "trending" | "flame" | "sparkles" | "shield" | "utensils";
  highlights?: string[];
}

export type BrandFilterGroup =
  | "Cafés"
  | "Fine Dining"
  | "Casual Dining"
  | "International Cuisine";

export interface BrandItem {
  slug: string;
  name: string;
  category: string;
  filterGroups: BrandFilterGroup[];
  location: string;
  photo: string;
  logo: string;
  href: string;
  shortDescription: string;
  description: string;
  conceptProfile?: {
    eyebrow?: string;
    heading: string;
    paragraphs: string[];
    governanceTitle: string;
    governanceBody: string;
    features: string[]
  }
  pillars?: BrandPillar[];
}

export const BRANDS_DATA: BrandItem[] = [
  {
    slug: "shakespeare",
    name: "Shakespeare",
    category: "Café • Restaurant & Patisserie",
    filterGroups: ["Cafés", "Fine Dining"],
    location: "Bawabat Al Sharq Mall • UAE",
    photo: "/images/brand-shakespeare.jpg",
    logo: "/images/brand-shakespeare-logo.jpg",
    href: "https://shakespeare.ae/",
    conceptProfile: {
      eyebrow: "Concept Profile",
      heading: "A Timeless Dining Experience, Reimagined for Modern Hospitality",
      paragraphs: [
        "Shakespeare Middle East reimagines the legacy of its classic predecessor, offering a refined retreat where literature and leisure intertwine. Located in the vibrant Bawabat Al Sharq, it's a haven for those who appreciate the aroma of freshly brewed coffee, inspired cuisine, and delectable French pastries.",
        "The ambiance is a blend of old-world charm and contemporary comfort, inviting guests to linger over meals and conversations. Here, every visit feels like stepping into a story where culture, taste, and timeless elegance converge.",
      ],
      governanceTitle: "Hospitality Management Governance",
      governanceBody:
        "Shakespeare Middle East is a premium dining concept known for its sophisticated ambiance, diverse menu offerings, and exceptional guest experiences. Managed under Platinum Hospitality Management, the brand reflects operational excellence, culinary consistency, and scalable growth potential across the region.",
      features: [
        "Freshly Brewed Artisan Specialty Coffee",
        "Delectable Daily French Pastries & Patisserie",
        "Old-World Victorian Charm with Modern Comfort",
        "Supervised by Platinum Hospitality Management",
      ],
    },
    shortDescription:
      "Victorian elegance, artisan French pastries, gourmet European menu, and handcrafted tea rituals.",
    description:
      "A nostalgic, ornate culinary haven celebrating heritage tea rituals, artisanal pastries, and grand Victorian dining. Under Platinum Hospitality, Shakespeare pairs timeless guest charm with disciplined, sustainable operations built for long-term excellence.",

    pillars: [
      {
        number: "01",
        title: "Sustainable Business Practices",
        description:
          "We integrate eco-friendly strategies to optimize energy use and reduce waste across all operations.",
        icon: "leaf",
        highlights: [
          "Energy-efficient kitchen systems",
          "Eco-conscious packaging & sourcing",
          "Zero-waste operational mindset",
        ],
      },
      {
        number: "02",
        title: "Resource Optimization",
        description:
          "Leveraging technology to minimize food waste, streamline supply chains, and improve cost efficiency.",
        icon: "settings",
        highlights: [
          "Smart inventory & demand forecasting",
          "Streamlined vendor supply chains",
          "Consistent portion & cost control",
        ],
      },
      {
        number: "03",
        title: "Long-Term Growth Mindset",
        description:
          "We focus on building scalable, future-ready solutions that foster sustainability and profitability.",
        icon: "trending",
        highlights: [
          "Scalable multi-branch playbooks",
          "Enduring guest loyalty & craft",
          "Sustainable franchise profitability",
        ],
      },
    ],
  },
  {
    slug: "otantik",
    name: "Otantik Café & Restaurant",
    category: "Middle Eastern Grills & Shisha Lounge",
    filterGroups: ["Cafés", "Fine Dining", "International Cuisine"],
    location: "Prime Waterfront Promenade • UAE",
    photo: "/images/brand-otantik.jpg",
    logo: "/images/brand-otantik-logo.jpg",
    href: "https://otantik.ae/",
    conceptProfile: {
      eyebrow: "Concept Profile • Otantik Café",
      heading: "Authentic Turkish Flavors. Timeless Hospitality.",
      paragraphs: [
        "Otantik Café & Restaurant brings the essence of traditional Turkish dining to the Middle East. Known for its warm hospitality, artisanal recipes, and culturally inspired interiors, the brand delivers an immersive culinary experience rooted in authenticity and quality.",
      ],
      governanceTitle: "Hospitality Management Governance",
      governanceBody:
        "Managed under Platinum Hospitality Management, Otantik reflects operational excellence and scalable brand growth.",
      features: [
        "Traditional Turkish Dining & Handcrafted Mezzes",
        "Warm Culturally Inspired Ottoman Interiors",
        "Charcoal Grilled Kebabs & Artisanal Pide",
        "Managed Under Platinum Hospitality Governance",
      ],
    },
    shortDescription:
      "Authentic charcoal grilled kebabs, rich mezze platters, freshly baked flatbreads, and ambient shisha terrace.",
    description:
      "Otantik Café & Restaurant serves authentic Turkish-Mediterranean cuisine in a cozy setting, offering rich flavors, warm hospitality, and a relaxed dining experience.",
    pillars: [
      {
        number: "01",
        title: "Artisanal Turkish Grills",
        description:
          "Succulent lumpwood charcoal-grilled meats, tender lamb kebabs, and rich regional marinades perfected over generations.",
        icon: "flame",
        highlights: [
          "Lumpwood charcoal flavor",
          "Freshly baked Turkish bread",
          "Signature mezze platters",
        ],
      },
      {
        number: "02",
        title: "Ottoman Lounge & Shisha",
        description:
          "Warm, ambient lighting, hand-woven textiles, and premium shisha terrace designed for shared gatherings with family and friends.",
        icon: "sparkles",
        highlights: [
          "Traditional tea & coffee rituals",
          "Al-fresco shisha terrace",
          "Warm Middle Eastern welcome",
        ],
      },
      {
        number: "03",
        title: "Platinum Operational Standard",
        description:
          "Structured operational systems that guarantee consistent food taste, stringent kitchen hygiene, and high culinary excellence.",
        icon: "shield",
        highlights: [
          "Strict ingredient traceability",
          "Professional kitchen leadership",
          "Sustainable franchise model",
        ],
      },
    ],
  },
  {
    slug: "chinese-connection",
    name: "Chinese Connection",
    category: "Contemporary Pan-Asian & Dim Sum",
    filterGroups: ["Fine Dining", "International Cuisine"],
    location: "Metropolitan Mall • UAE",
    photo: "/images/brand-chinese.jpg",
    logo: "/images/brand-chinese-logo.jpg",
    href: "https://chineseconnection.ae/",
    conceptProfile: {
      eyebrow: "Concept Profile • Chinese Connection",
      heading: "Bold Asian Flavors. Modern Dining Energy.",
      paragraphs: [
        "Chinese Connection is a contemporary Asian dining concept that brings together authentic Chinese flavors and modern lifestyle hospitality. Designed to cater to today's urban diners, the brand blends vibrant interiors, fast-casual service, and a diverse menu inspired by traditional Chinese cuisine.",
      ],
      governanceTitle: "Hospitality Management Governance",
      governanceBody:
        "Managed under Platinum Hospitality Management, Chinese Connection operates on standardized systems, ensuring consistent food quality, operational efficiency, and scalable growth potential across locations. The concept appeals to families, young professionals, and casual dining audiences seeking flavorful experiences in a dynamic setting.",
      features: [
        "Steamed Bamboo Dim Sum & Handmade Dumplings",
        "Sizzling High-Flame Wok Specialties & Noodles",
        "Vibrant Contemporary Pan-Asian Ambience",
        "Scalable Operations Managed by Platinum Hospitality",
      ],
    },
    shortDescription:
      "Sensory Asian gastronomy, steaming bamboo dim sum baskets, sizzling wok beef, and dramatic dining halls.",
    description:
      "Redefining Chinese cuisine in the UAE since 2000 with bold wok-fired dishes and authentic culinary heritage.",
    pillars: [
      {
        number: "01",
        title: "Artisanal Dim Sum & Wok Art",
        description:
          "Steaming handcrafted dim sum baskets, delicate soup dumplings, and fiery wok-hei stir-fries made with master culinary precision.",
        icon: "utensils",
        highlights: [
          "Hand-folded crystal dim sum",
          "Authentic wok-hei smokiness",
          "Signature Peking duck",
        ],
      },
      {
        number: "02",
        title: "Modern Lifestyle Dining",
        description:
          "Vibrant contemporary design, ambient mood lighting, and energetic dining flow perfectly suited for urban diners and families.",
        icon: "sparkles",
        highlights: [
          "Dynamic urban atmosphere",
          "Open kitchen spectacle",
          "Fast-casual hospitality",
        ],
      },
      {
        number: "03",
        title: "Scalable Growth Potential",
        description:
          "Engineered for seamless mall and flagship expansion, supported by Platinum standardized systems and cost optimization.",
        icon: "trending",
        highlights: [
          "Standardized culinary SOPs",
          "High kitchen turnaround",
          "Proven regional profitability",
        ],
      },
    ],
  },
  {
    slug: "gibran",
    name: "Gibran & Co",
    category: "Artisanal Lebanese",
    filterGroups: ["Fine Dining", "International Cuisine"],
    location: "Coastal Dining District • UAE",
    photo: "/images/brand-gibran.jpg",
    logo: "/images/brand-gibran-logo.jpg",
    href: "https://gibranandco.ae/",
    shortDescription:
      "A contemporary culinary house rooted in Lebanese traditions, fresh coastal ingredients, and refined table craft.",
    description:
      "A contemporary culinary house rooted in Lebanese traditions, fresh coastal ingredients, and refined table craft.",
  },
  {
    slug: "istanbul-tantouni",
    name: "Istanbul Tantouni",
    category: "Authentic Turkish",
    filterGroups: ["Casual Dining", "International Cuisine"],
    location: "Abu Dhabi • UAE",
    photo: "/images/brand-istanbul-food.jpg",
    logo: "/images/brand-istanbul-v2.jpg",
    href: "https://www.instagram.com/istanbul_tantouni?hvrq=Mmg4aTFhY29qM3Fr&utm_source=qr",
    shortDescription:
      "Rich Turkish culinary heritage — freshly seared tantouni wraps bursting with authentic spiced flavor.",
    description:
      "Experience the rich heritage of Turkish cooking — freshly seared tantouni wraps bursting with spiced flavor.",
  },
  {
    slug: "shawarma-king",
    name: "Shawarma King",
    category: "Gourmet Street Craft",
    filterGroups: ["Casual Dining"],
    location: "Abu Dhabi • UAE",
    photo: "/images/brand-shawarma-food.jpg",
    logo: "/images/brand-shawarma.jpg",
    href: "https://www.instagram.com/shawarma_king_uae?lqvp=MWYwNXNuM2gxOWgyMg%3D%3D&utm_source=qr",
    shortDescription:
      "Fresh, authentic shawarma crafted with marinated meats, house-made garlic sauces, and consistent quality.",
    description:
      "Preparing fresh, authentic shawarma crafted with marinated meats, house-made garlic sauces, and consistent quality.",
  },
  {
    slug: "bogo",
    name: "BOGO",
    category: "Signature Smash Burgers",
    filterGroups: ["Casual Dining"],
    location: "Abu Dhabi • UAE",
    photo: "/images/brand-bogo-food.jpg",
    logo: "/images/brand-bogo.jpg",
    href: "https://www.instagram.com/bogo_uae?knvt=MWc4dzFqbmEwNG45Mw%3D%3D&utm_source=qr",
    shortDescription:
      "Abu Dhabi-born comfort favorites — fresh, generous smash burgers paired with unbeatable buy-one-get-one value.",
    description:
      "An Abu Dhabi-born brand bringing everyday comfort favorites to the table — fresh, generous smash burgers paired with unbeatable buy-one-get-one value.",
  },
];

export function getBrandBySlug(slug: string): BrandItem | undefined {
  return BRANDS_DATA.find((b) => b.slug === slug);
}
