export interface HomePageContent {
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  overview: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleLine2: string;
    description: string;
    quote: string;
    quoteAuthor: string;
    quoteRole: string;
    inquiryTitle: string;
    inquiryBody: string;
    inquiryCta: string;
  };
  brandsShowcase: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
  };
  catering: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
  };
  franchise: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subEyebrow: string;
    description: string;
  };
  platinumStandard: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
  };
  philosophy: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
  };
  contact: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    location: string;
    email: string;
  };
  booking: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    formTitle: string;
    formSubtitle: string;
    openingHours: Array<{ day: string; hours: string }>;
    conciergeEyebrow: string;
    conciergeTitle: string;
    conciergePhone: string;
    conciergeEmail: string;
    conciergeRegion: string;
  };
  newsletter: {
    badge: string;
    title: string;
    subtitle: string;
  };
}

export const DEFAULT_HOME_CONTENT: HomePageContent = {
  hero: {
    eyebrow: "UAE-Based F&B Management",
    titleLine1: "Your Strategic Partner",
    titleLine2: "in Culinary Excellence",
    subtitle:
      "We refine, optimize, and elevate food & beverage businesses through quality, operational expertise, and sustainable growth.",
    primaryCta: "Explore Our Brands",
    secondaryCta: "Our Catering Services",
  },
  overview: {
    badge: "Company Overview",
    titleStart: "Platinum",
    titleHighlight: "Hospitality",
    titleLine2: "Management",
    description:
      "Platinum Hospitality Management is a UAE-based food and beverage management company dedicated to creating, operating, and elevating exceptional dining concepts. As a trusted partner in the hospitality industry, we specialize in delivering refined culinary experiences supported by strong operational expertise and sustainable growth strategies.",
    quote:
      "Great hospitality is built on consistency, strong systems, and a clear long-term vision. Our focus is on creating brands that perform sustainably while delivering memorable guest experiences.",
    quoteAuthor: "CEO & Founder • Platinum Hospitality",
    quoteRole: "Executive Leadership",
    inquiryTitle: "Business & Partnership Inquiries",
    inquiryBody:
      "Reach out to Platinum Hospitality Management for brand partnerships, restaurant management solutions, and hospitality collaborations.",
    inquiryCta: "Contact Us",
  },
  brandsShowcase: {
    badge: "Our Portfolio",
    titleStart: "A Diverse Family of",
    titleHighlight: "Culinary Brands",
    subtitle:
      "From signature kitchens to beloved dining spots, explore our family of brands.",
  },
  catering: {
    eyebrow: "Catering & Events",
    titleLine1: "Bespoke Culinary Craft",
    titleLine2: "For Every Occasion.",
    description:
      "From executive summits to grand private celebrations across the UAE, our catering division delivers curated menus, seamless logistics, and white-glove service.",
  },
  franchise: {
    badge: "Partnership Ecosystem",
    titleStart: "Your Franchise Journey",
    titleHighlight: "Starts Here",
    subEyebrow: "Comprehensive Support. Proven Systems.",
    description:
      "Platinum Hospitality Management provides end-to-end franchise support — from concept setup and operational training to marketing strategy and long-term business growth.",
  },
  platinumStandard: {
    badge: "The Platinum Standard",
    titleLine1: "Why Platinum Hospitality",
    titleLine2: "Management",
    subtitle:
      "A trusted partner delivering excellence across every aspect of hospitality management.",
  },
  philosophy: {
    badge: "Our Core Philosophy",
    titleStart: "Where Expertise Meets",
    titleHighlight: "Excellence.",
    subtitle:
      "We don't just support F&B businesses — we refine, optimize, and elevate them.",
  },
  contact: {
    eyebrow: "Get In Touch",
    titleStart: "Ready to Elevate",
    titleHighlight: "Your F&B Vision?",
    description:
      "Connect with our UAE management, catering, and franchise advisory team to discuss your next culinary venture.",
    location: "Dubai, United Arab Emirates",
    email: "info@platinumhospitality.ae",
  },
  booking: {
    badge: "Hospitality Hours & Reservations",
    titleStart: "Booking Table",
    titleHighlight: "In Online",
    description:
      "Reserve your table across any of our signature venues in Dubai and Abu Dhabi.",
    formTitle: "Book Your Table",
    formSubtitle:
      "Instant reservation inquiry. Our host team will confirm your seating within 30 minutes.",
    openingHours: [
      { day: "Monday", hours: "09:00 AM - 07:00 PM" },
      { day: "Tuesday", hours: "10:00 AM - 08:00 PM" },
      { day: "Wednesday", hours: "11:00 AM - 08:00 PM" },
      { day: "Thursday", hours: "11:00 AM - 09:00 PM" },
      { day: "Friday", hours: "01:00 PM - 09:00 PM" },
      { day: "Saturday", hours: "09:00 AM - 11:00 PM" },
      { day: "Sunday", hours: "01:00 PM - 07:00 PM" },
    ],
    conciergeEyebrow: "Direct Concierge Service",
    conciergeTitle: "Dedicated Hospitality Assistance",
    conciergePhone: "02-555-6900",
    conciergeEmail: "info@platinumhospitality.ae",
    conciergeRegion: "United Arab Emirates",
  },
  newsletter: {
    badge: "Newsletter",
    title: "Subscribe Our Newsletter",
    subtitle:
      "Stay informed with insights, updates, and hospitality industry news.",
  },
};

export function mergeHomeContent(
  partial?: Partial<HomePageContent> | null
): HomePageContent {
  if (!partial) return DEFAULT_HOME_CONTENT;
  return {
    hero: { ...DEFAULT_HOME_CONTENT.hero, ...partial.hero },
    overview: { ...DEFAULT_HOME_CONTENT.overview, ...partial.overview },
    brandsShowcase: {
      ...DEFAULT_HOME_CONTENT.brandsShowcase,
      ...partial.brandsShowcase,
    },
    catering: { ...DEFAULT_HOME_CONTENT.catering, ...partial.catering },
    franchise: { ...DEFAULT_HOME_CONTENT.franchise, ...partial.franchise },
    platinumStandard: {
      ...DEFAULT_HOME_CONTENT.platinumStandard,
      ...partial.platinumStandard,
    },
    philosophy: { ...DEFAULT_HOME_CONTENT.philosophy, ...partial.philosophy },
    contact: { ...DEFAULT_HOME_CONTENT.contact, ...partial.contact },
    booking: {
      ...DEFAULT_HOME_CONTENT.booking,
      ...partial.booking,
      openingHours:
        partial.booking?.openingHours && partial.booking.openingHours.length > 0
          ? partial.booking.openingHours
          : DEFAULT_HOME_CONTENT.booking.openingHours,
    },
    newsletter: { ...DEFAULT_HOME_CONTENT.newsletter, ...partial.newsletter },
  };
}
