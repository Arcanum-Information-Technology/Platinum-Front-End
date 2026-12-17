export interface BrandsPageContent {
  hero: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
}

export const DEFAULT_BRANDS_PAGE_CONTENT: BrandsPageContent = {
  hero: {
    eyebrow: "Our Portfolio",
    titleStart: "Our",
    titleHighlight: "Brands",
    subtitle:
      "Distinctive hospitality concepts united by operational expertise, culinary authenticity, and sustainable long-term growth across the UAE.",
  },
  portfolio: {
    eyebrow: "Our Portfolio",
    title: "A Collection of Distinctive Experiences",
    subtitle:
      "From timeless cafés to contemporary dining destinations, explore our diverse hospitality concepts.",
  },
};

export interface FranchisePageContent {
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
  };
}

export const DEFAULT_FRANCHISE_PAGE_CONTENT: FranchisePageContent = {
  hero: {
    badge: "Grow With Platinum Hospitality",
    titleStart: "Franchise &",
    titleHighlight: "Partnership Enquiry",
    subtitle:
      "Join hands with Platinum Hospitality Management to build and grow successful hospitality brands.",
  },
};

export interface ContactPageContent {
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
  };
}

export const DEFAULT_CONTACT_PAGE_CONTENT: ContactPageContent = {
  hero: {
    badge: "Connect With Platinum",
    titleStart: "Get In",
    titleHighlight: "Touch",
    subtitle: "Business & Partnership Enquiries",
  },
};

export interface CateringPageContent {
  banner: {
    sectionName: string;
    eyebrow: string;
    description: string;
  };
}

export const DEFAULT_CATERING_PAGE_CONTENT: CateringPageContent = {
  banner: {
    sectionName: "Catering",
    eyebrow: "Bespoke Events & Dining",
    description:
      "Our dedicated Catering & Events portal is currently in progress. Please reach out to our team for corporate galas, private dining, and custom event proposals.",
  },
};
