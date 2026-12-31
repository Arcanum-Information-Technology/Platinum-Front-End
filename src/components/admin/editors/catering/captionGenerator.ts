const KEYWORD_CAPTIONS: Array<[RegExp, string]> = [
  [/wedding|bride|nikah|ladies/i, "Elegant Wedding Banquet & Table Styling"],
  [/chef|cook|kitchen|culinary/i, "Live Chef Finishing & Culinary Craftsmanship"],
  [/buffet|station|chafing|spread/i, "Curated Buffet Spread & Live Service"],
  [/salad|quinoa|fresh|greens/i, "Fresh Seasonal Salads & Botanical Garnish"],
  [/dessert|cake|pastry|sweet|tart/i, "Artisanal Patisserie & Dessert Presentation"],
  [/canape|starter|mezze|wrap|slider/i, "Refined Canapés & Gourmet Starters"],
  [/coffee|tea|juice|drink|bar/i, "Signature Beverage & Hospitality Bar"],
  [/corporate|summit|meeting|conference|stryker/i, "Corporate Event Dining & Executive Service"],
  [/atrium|garden|palm|jge|outdoor/i, "Memorable Hospitality in Distinguished Venues"],
  [/table|banquet|dining|setup|candle/i, "Candlelit Banquet & Refined Table Setup"],
];

const FALLBACK_CAPTIONS = [
  "Refined Culinary Presentation & Service",
  "Signature Banquet Styling & Hospitality",
  "Thoughtfully Curated Event Dining by PHM",
  "Memorable Moments & Attentive Hospitality",
];

export function generateCateringCaption(
  source: string,
  indexHint = 0
): string {
  const filePart = source.split("/").pop()?.split("?")[0] ?? source;
  for (const [pattern, caption] of KEYWORD_CAPTIONS) {
    if (pattern.test(source)) return caption;
  }

  const cleaned = filePart
    .replace(/\.[^.]+$/, "")
    .replace(/\b(img|dsc|pxl|vid|media|phm|gov-event)\b/gi, "")
    .replace(/[-_]+\d+/g, " ")
    .replace(/\d+/g, " ")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length >= 4) {
    return cleaned.replace(/\b\w/g, (c) => c.toUpperCase());
  }

  return FALLBACK_CAPTIONS[indexHint % FALLBACK_CAPTIONS.length];
}
