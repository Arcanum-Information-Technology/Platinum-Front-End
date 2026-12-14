export interface BrandShowcaseItem {
  name: string;
  shortLabel: string;
  category: string;
  photo: string;
  logo: string;
  href?: string;
  description: string;
}

export const FEATURED_BRANDS: BrandShowcaseItem[] = [
  {
    name: "Shakespeare",
    shortLabel: "Shakespeare",
    category: "Victorian Cafe & Bistro",
    photo: "/images/brand-shakespeare.jpg",
    logo: "/images/brand-shakespeare-logo.jpg",
    href: "https://shakespeare.ae/",
    description:
      "A nostalgic, ornate culinary haven celebrating heritage tea rituals, artisanal pastries, and grand Victorian dining.",
  },
  {
    name: "Otantik Café & Restaurant",
    shortLabel: "Levantine & Grill",
    category: "Levantine & Grill",
    photo: "/images/brand-otantik.jpg",
    logo: "/images/brand-otantik-logo.jpg",
    href: "https://otantik.ae/",
    description:
      "Serving authentic Turkish-Mediterranean cuisine in a warm setting with charcoal-grilled flavors and mezze traditions.",
  },
  {
    name: "Chinese Connection",
    shortLabel: "Contemporary Asian",
    category: "Contemporary Asian",
    photo: "/images/brand-chinese.jpg",
    logo: "/images/brand-chinese-logo.jpg",
    href: "https://chineseconnection.ae/",
    description:
      "Redefining Chinese cuisine in the UAE since 2000 with bold wok-fired dishes and authentic culinary heritage.",
  },
  {
    name: "Gibran & Co",
    shortLabel: "Artisanal Lebanese",
    category: "Artisanal Lebanese",
    photo: "/images/brand-gibran.jpg",
    logo: "/images/brand-gibran-logo.jpg",
    href: "https://gibranandco.ae/",
    description:
      "A contemporary culinary house rooted in Lebanese traditions, fresh coastal ingredients, and refined table craft.",
  },
  {
    name: "Istanbul Tantouni",
    shortLabel: "Authentic Turkish",
    category: "Authentic Turkish",
    photo: "/images/brand-istanbul-food.jpg",
    logo: "/images/brand-istanbul-v2.jpg",
    href: "https://www.instagram.com/istanbul_tantouni?hvrq=Mmg4aTFhY29qM3Fr&utm_source=qr",
    description:
      "Experience the rich heritage of Turkish cooking — freshly seared tantouni wraps bursting with spiced flavor.",
  },
  {
    name: "Shawarma King",
    shortLabel: "Gourmet Street Craft",
    category: "Gourmet Street Craft",
    photo: "/images/brand-shawarma-food.jpg",
    logo: "/images/brand-shawarma.jpg",
    href: "https://www.instagram.com/shawarma_king_uae?lqvp=MWYwNXNuM2gxOWgyMg%3D%3D&utm_source=qr",
    description:
      "Preparing fresh, authentic shawarma crafted with marinated meats, house-made garlic sauces, and consistent quality.",
  },
  {
    name: "BOGO",
    shortLabel: "BOGO",
    category: "Signature Smash Burgers",
    photo: "/images/brand-bogo-food.jpg",
    logo: "/images/brand-bogo.jpg",
    href: "https://www.instagram.com/bogo_uae?knvt=MWc4dzFqbmEwNG45Mw%3D%3D&utm_source=qr",
    description:
      "An Abu Dhabi-born brand bringing everyday comfort favorites to the table — fresh, generous smash burgers paired with unbeatable buy-one-get-one value.",
  },
];
