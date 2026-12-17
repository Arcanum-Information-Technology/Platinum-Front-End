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
