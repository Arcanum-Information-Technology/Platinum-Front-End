export const BOOKING_VENUES = [
  "Shakespeare Middle East",
  "Otantik Café & Restaurant",
  "Chinese Connection",
  "Gibran & Co",
  "Istanbul Tantouni",
  "Shawarma King",
  "BOGO",
];

export const SLUG_TO_VENUE: Record<string, string> = {
  shakespeare: "Shakespeare Middle East",
  otantik: "Otantik Café & Restaurant",
  "chinese-connection": "Chinese Connection",
  gibran: "Gibran & Co",
  "istanbul-tantouni": "Istanbul Tantouni",
  "shawarma-king": "Shawarma King",
  bogo: "BOGO",
};

export const VENUE_TO_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(SLUG_TO_VENUE).map(([slug, name]) => [name, slug])
);
