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
