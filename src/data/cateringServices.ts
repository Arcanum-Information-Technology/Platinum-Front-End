export type CateringEventType =
  | "Corporate Event"
  | "Private Celebration"
  | "Official / Public Event";

export const CATERING_EVENT_TYPES: CateringEventType[] = [
  "Corporate Event",
  "Private Celebration",
  "Official / Public Event",
];

export interface CateringDivision {
  number: string;
  label: string;
  headline: string;
  description: string;
  cta: string;
  eventType: CateringEventType;
  image: string;
  imageAlt: string;
}

export const CATERING_DIVISIONS: CateringDivision[] = [
  {
    number: "01",
    label: "Corporate Catering",
    headline: "Impress. Connect. Inspire.",
    description:
      "Refined hospitality for business meetings, conferences, executive gatherings and corporate celebrations.",
    cta: "Plan Your Corporate Event",
    eventType: "Corporate Event",
    image: "/assets/Stryker/phm126.jpg",
    imageAlt: "Otantik by Platinum Hospitality corporate catering presentation",
  },
  {
    number: "02",
    label: "Private Catering",
    headline: "Celebrate Beautifully.",
    description:
      "Personalized culinary experiences for weddings, intimate gatherings and life's most meaningful moments.",
    cta: "Plan Your Celebration",
    eventType: "Private Celebration",
    image: "/assets/Ladies Wedding/phm128.png",
    imageAlt: "Elegant private wedding banquet hall prepared for guests",
  },
  {
    number: "03",
    label: "Official & Public Events",
    headline: "Distinguished Hospitality.",
    description:
      "Thoughtfully coordinated catering and professional hospitality for official gatherings, institutional events and significant occasions.",
    cta: "Discuss Your Event",
    eventType: "Official / Public Event",
    image: "/assets/JGE/phm11.png",
    imageAlt: "Candlelit tiered reception display for official and public events",
  },
];
