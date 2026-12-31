import type { EventPhoto } from "@/data/cateringPhotos";
import type { CateringEventType } from "@/data/cateringServices";

export interface CateringTrustItem {
  num: string;
  title: string;
  detail: string;
}

export interface CateringDivisionCopy {
  number: string;
  label: string;
  headline: string;
  description: string;
  cta: string;
  eventType: CateringEventType;
  image: string;
  imageAlt: string;
}

export interface CateringCommitmentItem {
  num: string;
  title: string;
  description: string;
}

export interface CateringStepItem {
  step: string;
  title: string;
  description: string;
}

export interface CateringFaqItem {
  q: string;
  a: string;
}

export interface CateringFullContent {
  banner: {
    sectionName: string;
    eyebrow: string;
    description: string;
  };
  trust: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subheadline: string;
    description: string;
    ctaText: string;
    pillars: CateringTrustItem[];
  };
  divisions: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    items: CateringDivisionCopy[];
  };
  showcase: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    ctaText: string;
  };
  whyChoose: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    ctaText: string;
    items: CateringCommitmentItem[];
  };
  process: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    quote: string;
    ctaText: string;
    steps: CateringStepItem[];
  };
  faq: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    items: CateringFaqItem[];
  };
  inquiry: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    formTitle: string;
    formSubtitle: string;
  };
  gallery?: EventPhoto[];
}

export const DEFAULT_CATERING_FULL_CONTENT: CateringFullContent = {
  banner: {
    sectionName: "Exceptional Catering. Unforgettable Occasions.",
    eyebrow: "Bespoke Events & Hospitality",
    description:
      "From distinguished corporate gatherings to intimate private celebrations, Platinum Hospitality Management brings culinary expertise, thoughtful presentation, and exceptional hospitality to your most important occasions.",
  },
  trust: {
    eyebrow: "The Platinum Standard",
    titleStart: "Hospitality Beyond",
    titleHighlight: "Expectations.",
    subheadline: "Every Detail. Exceptionally Considered.",
    description:
      "True hospitality is felt in the quiet details—a thoughtfully composed menu, an unhurried table, and service that anticipates your guests before they ask.",
    ctaText: "Discuss Your Occasion",
    pillars: [
      { num: "01", title: "Multi-Brand Culinary Expertise", detail: "Menus crafted by the culinary teams behind Platinum Hospitality Management's signature dining concepts." },
      { num: "02", title: "Tailored Catering Experiences", detail: "Every event is shaped around your occasion, guest profile, and the atmosphere of your venue." },
      { num: "03", title: "Professional Hospitality Service", detail: "Composed, attentive teams trained to uphold refined standards from arrival to final course." },
      { num: "04", title: "Quality Ingredients & Presentation", detail: "Thoughtfully sourced ingredients paired with elevated buffet, plated, and live station styling." },
      { num: "05", title: "Attention to Every Detail", detail: "Seamless coordination across timing, tableware, and on-site flow so nothing is left to chance." },
      { num: "06", title: "Event-Specific Menu Planning", detail: "Balanced menu curation tailored for corporate gatherings, official receptions, and private celebrations." },
    ],
  },
  divisions: {
    eyebrow: "Our Catering Divisions",
    titleStart: "Distinctive Experiences for",
    titleHighlight: "Every Occasion.",
    description:
      "Whatever brings you together, make it exceptional with thoughtfully curated catering and refined hospitality.",
    items: [
      { number: "01", label: "Corporate Catering", headline: "Impress. Connect. Inspire.", description: "Refined hospitality for business meetings, conferences, executive gatherings and corporate celebrations.", cta: "Plan Your Corporate Event", eventType: "Corporate Event", image: "/assets/Stryker/phm126.jpg", imageAlt: "Otantik by Platinum Hospitality corporate catering presentation" },
      { number: "02", label: "Private Catering", headline: "Celebrate Beautifully.", description: "Personalized culinary experiences for weddings, intimate gatherings and life's most meaningful moments.", cta: "Plan Your Celebration", eventType: "Private Celebration", image: "/assets/Ladies Wedding/phm128.png", imageAlt: "Elegant private wedding banquet hall prepared for guests" },
      { number: "03", label: "Official & Public Events", headline: "Distinguished Hospitality.", description: "Thoughtfully coordinated catering and professional hospitality for official gatherings, institutional events and significant occasions.", cta: "Discuss Your Event", eventType: "Official / Public Event", image: "/assets/JGE/phm11.png", imageAlt: "Candlelit tiered reception display for official and public events" },
    ],
  },
  showcase: {
    eyebrow: "Signature Event Showcase",
    titleStart: "Exceptional Moments.",
    titleHighlight: "Real Experiences.",
    description:
      "Discover the culinary craftsmanship, thoughtful presentation and refined hospitality behind our catering experiences—featuring authentic moments from our UAE government entity reception.",
    ctaText: "Let's Create Your Next Exceptional Event",
  },
  whyChoose: {
    eyebrow: "The Confidence of Choosing PHM",
    titleStart: "Your Occasion.",
    titleHighlight: "Our Commitment.",
    description: "Enjoy the moments that matter, knowing the details are thoughtfully considered.",
    ctaText: "Let's Plan Your Event",
    items: [
      { num: "01", title: "We Listen First.", description: "Your vision, occasion and requirements shape the catering experience we create for you." },
      { num: "02", title: "Excellence on Every Plate.", description: "Distinctive culinary expertise, thoughtfully curated menus and refined presentation." },
      { num: "03", title: "Every Guest Matters.", description: "Thoughtful menu selections and attentive hospitality designed around your guests." },
      { num: "04", title: "Host with Confidence.", description: "Focus on your guests while our team takes care of the hospitality details." },
    ],
  },
  process: {
    eyebrow: "From Vision to Celebration",
    titleStart: "Your Event,",
    titleHighlight: "Made Effortless.",
    description: "Three simple steps to an exceptional catering experience.",
    quote: "Every memorable occasion begins with a conversation.",
    ctaText: "Start Planning Your Event",
    steps: [
      { step: "01", title: "Share Your Vision", description: "Tell us about your occasion, guests and preferences." },
      { step: "02", title: "Curate Your Experience", description: "Together, we shape your menu and hospitality experience." },
      { step: "03", title: "Enjoy Every Moment", description: "Welcome your guests and enjoy your special occasion." },
    ],
  },
  faq: {
    eyebrow: "Common Questions",
    titleStart: "Frequently Asked",
    titleHighlight: "Questions",
    items: [
      { q: "Can menus be customized for our event?", a: "Yes. Every catering proposal is tailored around your event format, guest profile, and culinary preferences, drawing from Platinum Hospitality Management's dining concepts." },
      { q: "Do you accommodate dietary preferences and restrictions?", a: "Please share any dietary requirements or preferences in your enquiry so our culinary team can plan suitable options for your guests." },
      { q: "How does the catering quotation process work?", a: "Once you submit your event details—date, location, estimated guest count, and event type—our team reviews your requirements and prepares a tailored quotation." },
      { q: "Are service staff and setup arrangements included?", a: "Yes, we coordinate presentation, setup, and hospitality service options based on your venue and event style. Specific logistics are confirmed during consultation." },
      { q: "Which UAE locations and guest capacities do you serve?", a: "Include your emirate, venue, and estimated guest count in the enquiry form below so our team can confirm availability and operational arrangements for your location." },
      { q: "How far in advance should we book catering?", a: "We recommend reaching out as soon as your event date and guest estimate are clear so our team has ample time to coordinate menus and logistics." },
    ],
  },
  inquiry: {
    eyebrow: "Plan Your Event",
    titleStart: "Let's Create Something",
    titleHighlight: "Exceptional Together.",
    description: "Tell us about your upcoming event, and let's create a catering experience tailored to your occasion, your guests and your vision.",
    formTitle: "Catering Enquiry",
    formSubtitle: "Request a Personalized Quote",
  },
};

export function mergeCateringContent(
  raw?: Partial<CateringFullContent> | null
): CateringFullContent {
  const d = DEFAULT_CATERING_FULL_CONTENT;
  if (!raw) return d;
  return {
    banner: { ...d.banner, ...raw.banner },
    trust: { ...d.trust, ...raw.trust, pillars: raw.trust?.pillars ?? d.trust.pillars },
    divisions: { ...d.divisions, ...raw.divisions, items: raw.divisions?.items ?? d.divisions.items },
    showcase: { ...d.showcase, ...raw.showcase },
    whyChoose: { ...d.whyChoose, ...raw.whyChoose, items: raw.whyChoose?.items ?? d.whyChoose.items },
    process: { ...d.process, ...raw.process, steps: raw.process?.steps ?? d.process.steps },
    faq: { ...d.faq, ...raw.faq, items: raw.faq?.items ?? d.faq.items },
    inquiry: { ...d.inquiry, ...raw.inquiry },
    gallery: raw.gallery,
  };
}
