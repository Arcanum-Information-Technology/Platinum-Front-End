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
