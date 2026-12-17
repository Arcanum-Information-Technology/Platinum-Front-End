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
  application: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    ctaText: string;
  };
  ecosystem: {
    badge: string;
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    pillars: Array<{
      title: string;
      description: string;
    }>;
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
  application: {
    badge: "Franchise Onboarding",
    titleStart: "Submit Franchise",
    titleHighlight: "Application",
    subtitle:
      "Our franchise development team will review your application and schedule a private discovery call.",
    ctaText: "Submit Franchise Application",
  },
  ecosystem: {
    badge: "Partnership Ecosystem",
    eyebrow: "Your Franchise Journey Starts Here",
    titleStart: "Comprehensive Support.",
    titleHighlight: "Proven Systems.",
    description:
      "Platinum Hospitality Management provides end-to-end franchise support — from concept setup and operational training to marketing strategy and long-term business growth.",
    pillars: [
      {
        title: "Turnkey Architecture & Design",
        description:
          "Complete layout engineering, luxury interior design schematics, and equipment procurement tailored to your venue footprint.",
      },
      {
        title: "Centralized Supply Chain",
        description:
          "Direct access to verified international food suppliers, standardized ingredient bulk-pricing, and specialized packaging.",
      },
      {
        title: "Master Chef & Service Training",
        description:
          "Comprehensive front-of-house hospitality training, back-of-house culinary SOPs, and ongoing head chef certifications.",
      },
      {
        title: "Omnichannel Marketing & CRM",
        description:
          "Regional brand campaigns, localized digital advertising, social media playbooks, and loyalty program integration.",
      },
    ],
  },
};

export function mergeFranchiseContent(
  partial?: Partial<FranchisePageContent> | null
): FranchisePageContent {
  if (!partial) return DEFAULT_FRANCHISE_PAGE_CONTENT;
  return {
    hero: { ...DEFAULT_FRANCHISE_PAGE_CONTENT.hero, ...partial.hero },
    application: {
      ...DEFAULT_FRANCHISE_PAGE_CONTENT.application,
      ...partial.application,
    },
    ecosystem: {
      ...DEFAULT_FRANCHISE_PAGE_CONTENT.ecosystem,
      ...partial.ecosystem,
      pillars:
        partial.ecosystem?.pillars && partial.ecosystem.pillars.length > 0
          ? partial.ecosystem.pillars
          : DEFAULT_FRANCHISE_PAGE_CONTENT.ecosystem.pillars,
    },
  };
}

export interface ContactPageContent {
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
  };
  info: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    location: string;
    phone: string;
    email: string;
  };
  form: {
    title: string;
    subtitle: string;
    ctaText: string;
  };
}

export const DEFAULT_CONTACT_PAGE_CONTENT: ContactPageContent = {
  hero: {
    badge: "Connect With Platinum",
    titleStart: "Get In",
    titleHighlight: "Touch",
    subtitle: "Business & Partnership Enquiries",
  },
  info: {
    badge: "Business & Partnership Enquiries",
    titleStart: "Connect Directly With Our",
    titleHighlight: "Corporate Team",
    description:
      "Connect with Platinum Hospitality Management for franchise opportunities, brand partnerships, and hospitality management solutions. Our team is ready to assist you with strategic guidance and collaboration discussions.",
    location: "United Arab Emirates",
    phone: "02-555-6900",
    email: "info@platinumhospitality.ae",
  },
  form: {
    title: "Send Us A Message",
    subtitle:
      "Fill out the inquiry form below and our partnerships desk will respond promptly.",
    ctaText: "Send Message",
  },
};

export function mergeContactContent(
  partial?: Partial<ContactPageContent> | null
): ContactPageContent {
  if (!partial) return DEFAULT_CONTACT_PAGE_CONTENT;
  return {
    hero: { ...DEFAULT_CONTACT_PAGE_CONTENT.hero, ...partial.hero },
    info: { ...DEFAULT_CONTACT_PAGE_CONTENT.info, ...partial.info },
    form: { ...DEFAULT_CONTACT_PAGE_CONTENT.form, ...partial.form },
  };
}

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
