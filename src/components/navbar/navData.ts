export type ModalMode = "enquire" | "catering" | null;

export const PORTFOLIO_BRANDS = [
  "Shakespeare",
  "Otantik Café & Restaurant",
  "Chinese Connection",
  "Gibran & Co",
  "Istanbul Tantouni",
  "Shawarma King",
  "BOGO",
];

export const BRAND_ABOUT_ANCHORS: Record<string, string> = {
  Shakespeare: "/brands/shakespeare",
  "Otantik Café & Restaurant": "/brands/otantik",
  "Chinese Connection": "/brands/chinese-connection",
  "Gibran & Co": "/brands/gibran",
  "Istanbul Tantouni": "/brands/istanbul-tantouni",
  "Shawarma King": "/brands/shawarma-king",
  BOGO: "/brands/bogo",
};

export const BRAND_EXTERNAL_LINKS: Record<string, string> = {
  Shakespeare: "https://shakespeare.ae/",
  "Otantik Café & Restaurant": "https://otantik.ae/",
  "Chinese Connection": "https://chineseconnection.ae/",
  "Gibran & Co": "https://gibranandco.ae/",
  "Istanbul Tantouni":
    "https://www.instagram.com/istanbul_tantouni?hvrq=Mmg4aTFhY29qM3Fr&utm_source=qr",
  "Shawarma King":
    "https://www.instagram.com/shawarma_king_uae?lqvp=MWYwNXNuM2gxOWgyMg%3D%3D&utm_source=qr",
  BOGO: "https://www.instagram.com/bogo_uae?knvt=MWc4dzFqbmEwNG45Mw%3D%3D&utm_source=qr",
};

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Brands", href: "/brands" },
  { label: "Catering", href: "/catering" },
  { label: "Franchise", href: "/franchise" },
  { label: "Contact Us", href: "/contact-us" },
];
