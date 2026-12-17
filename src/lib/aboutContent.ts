export interface AboutPageContent {
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaText: string;
  };
  banner: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
  };
  leadershipHeritage: {
    badge: string;
    title: string;
    description: string;
    visionTitle: string;
    visionAuthor: string;
    quote: string;
    imageCaption: string;
  };
  story: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    pillText: string;
  };
  operationalExcellence: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    ctaText: string;
    indexEyebrow: string;
    indexTitle: string;
  };
  timeline: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    milestones: Array<{
      year: string;
      title: string;
      description: string;
    }>;
  };
  visionMission: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    visionTitle: string;
    visionDescription: string;
    missionTitle: string;
    missionDescription: string;
  };
  founders: {
    badge: string;
    title: string;
    subtitle: string;
    members: Array<{
      name: string;
      role: string;
      bio: string;
    }>;
  };
}

export const DEFAULT_ABOUT_CONTENT: AboutPageContent = {
  hero: {
    eyebrow: "Who We Are",
    titleLine1: "Where Expertise Meets",
    titleLine2: "Culinary Excellence",
    subtitle:
      "A UAE-based F&B management company powering distinctive brands through quality, operational expertise and sustainable growth.",
    ctaText: "Discover our story",
  },
  banner: {
    badge: "Our Identity & Purpose",
    titleLine1: "About Platinum Hospitality",
    titleLine2: "Management",
    subtitle:
      "A premier UAE-based food and beverage management company dedicated to creating, operating, and elevating exceptional dining concepts.",
  },
  leadershipHeritage: {
    badge: "Leadership & Heritage",
    title: "Platinum Hospitality Management",
    description:
      "Platinum Hospitality Management is a UAE-based food and beverage management company dedicated to creating, operating, and elevating exceptional dining concepts. As a trusted partner in the hospitality industry, we specialize in delivering refined culinary experiences supported by strong operational expertise and sustainable growth strategies.",
    visionTitle: "Executive Vision",
    visionAuthor: "CEO & Founder Platinum Hospitality",
    quote:
      "We believe hospitality goes beyond food. It's about consistency, experience, and long-term value — delivered through thoughtful management and refined execution.",
    imageCaption:
      "Artisanal Panini with spinach leaves, tomatoes & melted cheese",
  },
  story: {
    eyebrow: "Who We Are",
    titleLine1: "More Than Hospitality.",
    titleLine2: "We Build Brands.",
    description:
      "Platinum Hospitality is a UAE-based F&B management company powering successful brands like Shakespeare, Otantik Cafe & Restaurant, Chinese Connection, Gibran & Co, Istanbul Tantouni, Shawarma King, and BOGO. With decades of experience, we deliver tailored strategies that enhance quality, streamline efficiency, and drive sustainable growth.",
    pillText: "UAE-Based F&B Management",
  },
  operationalExcellence: {
    eyebrow: "Decades of Hospitality Management Excellence",
    titleLine1: "Strategic Expertise.",
    titleLine2: "Operational Precision.",
    description:
      "With decades of combined industry experience, Platinum Hospitality Management specializes in building, managing, and scaling high-performing food and beverage brands. From concept development to daily operations, our team ensures consistency, efficiency, and long-term profitability across every hospitality venture we lead.",
    ctaText: "Partner With Us",
    indexEyebrow: "Performance Benchmarks",
    indexTitle: "Operational Standards Index",
  },
  timeline: {
    eyebrow: "Our Historical Trajectory",
    titleStart: "Milestones That",
    titleHighlight: "Define Us",
    subtitle:
      "From artisanal beginnings to regional multi-brand hospitality leadership.",
    milestones: [
      {
        year: "1989",
        title: "Foundation of Hospitality Vision",
        description:
          "The roots of our hospitality journey began with a passion for culinary excellence and guest experience, laying the groundwork for future brand development.",
      },
      {
        year: "1998",
        title: "Expansion into Multi-Concept Dining",
        description:
          "We expanded operations by introducing diverse restaurant concepts, strengthening operational systems and brand positioning.",
      },
      {
        year: "2007",
        title: "Operational Excellence & Brand Recognition",
        description:
          "Our management frameworks matured, earning recognition for quality standards, operational consistency, and hospitality innovation.",
      },
      {
        year: "2017",
        title: "Portfolio Growth & Regional Expansion",
        description:
          "We scaled our brand portfolio, managing multiple hospitality ventures and expanding our presence across key markets.",
      },
    ],
  },
  visionMission: {
    badge: "Philosophy & Purpose",
    titleStart: "Where Expertise",
    titleHighlight: "Meets Excellence.",
    subtitle:
      "We don't just support F&B businesses — we refine, optimize and elevate them. From high-quality culinary solutions to seamless management, we ensure consistency, efficiency and profitability at every step.",
    visionTitle: "Our Vision",
    visionDescription:
      "To be the gold standard in F&B management, delivering world-class hospitality solutions that balance quality, efficiency and innovation.",
    missionTitle: "Our Mission",
    missionDescription:
      "Deliver exceptional quality and operational expertise across restaurants, catering and event planning.",
  },
  founders: {
    badge: "Leadership & Culinary Masters",
    title: "Meet Our Founders",
    subtitle: "Platinum Hospitality",
    members: [
      {
        name: "Aroldo De Marco",
        role: "Founder & Chef",
        bio: "Visionary restaurateur and culinary master behind the foundation of Platinum Hospitality, orchestrating world-class dining standards across the UAE.",
      },
      {
        name: "Quetzalli Antonio",
        role: "Co-Founder & Chef",
        bio: "Renowned culinary innovator and master patisserie artisan, steering concept innovation, recipe precision, and guest experience.",
      },
      {
        name: "Jovanni Scutari",
        role: "Head Chef",
        bio: "Leading executive kitchen operations, menu architecture, and culinary execution across all portfolio brand kitchens.",
      },
      {
        name: "Edda Rivera",
        role: "HR Manager",
        bio: "Directing hospitality talent acquisition, cultural alignment, customer service excellence, and corporate human resources.",
      },
    ],
  },
};

export function mergeAboutContent(
  partial?: Partial<AboutPageContent> | null
): AboutPageContent {
  if (!partial) return DEFAULT_ABOUT_CONTENT;
  return {
    hero: { ...DEFAULT_ABOUT_CONTENT.hero, ...partial.hero },
    banner: { ...DEFAULT_ABOUT_CONTENT.banner, ...partial.banner },
    leadershipHeritage: {
      ...DEFAULT_ABOUT_CONTENT.leadershipHeritage,
      ...partial.leadershipHeritage,
    },
    story: { ...DEFAULT_ABOUT_CONTENT.story, ...partial.story },
    operationalExcellence: {
      ...DEFAULT_ABOUT_CONTENT.operationalExcellence,
      ...partial.operationalExcellence,
    },
    timeline: {
      ...DEFAULT_ABOUT_CONTENT.timeline,
      ...partial.timeline,
      milestones:
        partial.timeline?.milestones && partial.timeline.milestones.length > 0
          ? partial.timeline.milestones
          : DEFAULT_ABOUT_CONTENT.timeline.milestones,
    },
    visionMission: {
      ...DEFAULT_ABOUT_CONTENT.visionMission,
      ...partial.visionMission,
    },
    founders: {
      ...DEFAULT_ABOUT_CONTENT.founders,
      ...partial.founders,
      members:
        partial.founders?.members && partial.founders.members.length > 0
          ? partial.founders.members
          : DEFAULT_ABOUT_CONTENT.founders.members,
    },
  };
}
