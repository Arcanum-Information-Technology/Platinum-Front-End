export type BookingStatus =
  | "pending"
  | "contacted"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface AdminBooking {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  brandName: string;
  brandSlug: string;
  date: string;
  time: string;
  partySize: number;
  status: BookingStatus;
  specialRequest?: string;
  createdAt: string;
}

export type InquiryType = "franchise" | "catering" | "contact";
export type InquiryStatus =
  | "new"
  | "in_review"
  | "responded"
  | "discovery_call"
  | "approved"
  | "declined"
  | "contacted"
  | "resolved"
  | "archived";

export interface AdminInquiry {
  id: string;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  meta: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface CorporateProfile {
  isLiveAcceptingBookings: boolean;
  telephone: string;
  conciergeEmail: string;
  streetAddress: string;
  city: string;
  stateRegion: string;
  postalCode: string;
  country: string;
  latitude: string;
  longitude: string;
  priceRange: string;
  cuisineType: string;
  tagline: string;
}

export const EMPTY_CORPORATE_PROFILE: CorporateProfile = {
  isLiveAcceptingBookings: true,
  telephone: "",
  conciergeEmail: "",
  streetAddress: "",
  city: "",
  stateRegion: "",
  postalCode: "",
  country: "",
  latitude: "",
  longitude: "",
  priceRange: "",
  cuisineType: "",
  tagline: "",
};

export type PageStatus = "published" | "draft";

export interface CmsPage {
  id: number;
  title: string;
  slug: string;
  template: string;
  sectionsCount: number;
  sections?: Record<string, unknown>;
  status: PageStatus;
  isSystem: boolean;
  updatedAt?: string;
}

export interface AdminActivityLog {
  id: number;
  actorName: string;
  actorEmail: string | null;
  action: string;
  description: string;
  ipAddress: string;
  createdAt: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  badge: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
  isPublished: boolean;
  createdAt?: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
  isPublished: boolean;
  createdAt?: string;
}
