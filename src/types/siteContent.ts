export interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineLead: string;
  headlineEmphasis: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  note: string;
  image: string;
  imageAlt: string;
}

export interface EssentialPoint {
  id: string;
  label: string;
  text: string;
}

export interface ServiceOffering {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  projectOption: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface AdditionalService {
  id: string;
  title: string;
  description: string;
}

export interface AiPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface AiUseCase {
  id: string;
  sector: string;
  workflowTitle: string;
  beforeText: string;
  afterText: string;
  toolBuilt: string;
  savingSummary: string;
}

export interface RedesignComparison {
  id: string;
  clientLabel: string;
  sector: string;
  headline: string;
  summary: string;
  beforeNotes: string[];
  afterNotes: string[];
  beforeImage: string;
  afterImage: string;
  legacyTheme: 'trades' | 'advisory' | 'studio' | 'blank';
}

export interface PortfolioProject {
  id: string;
  category: 'Business' | 'Professional' | 'Specialist';
  eyebrow: string;
  title: string;
  description: string;
  previewImage: string;
  fullImage: string;
  imageAlt: string;
  linkLabel: string;
  customTheme?: 'helen' | 'greenco' | 'celtic';
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteContent {
  brand: {
    name: string;
    logoImage: string;
    email: string;
    ctaLabel: string;
    copyrightOwner: string;
    locationNote: string;
  };
  heroSlides: HeroSlide[];
  essentials: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    points: EssentialPoint[];
  };
  services: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    intro: string;
    featured: ServiceOffering[];
    additionalEyebrow: string;
    additionalHeadlineLead: string;
    additionalHeadlineEmphasis: string;
    additionalIntro: string;
    additionalCta: string;
    additionalItems: AdditionalService[];
  };
  aiSection: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    lead: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
    pillars: AiPillar[];
    useCasesHeading: string;
    useCasesSubheading: string;
    useCases: AiUseCase[];
    ctaLabel: string;
    secondaryCtaLabel: string;
  };
  work: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    intro: string;
    projects: PortfolioProject[];
  };
  redesignShowcase: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    intro: string;
    items: RedesignComparison[];
  };
  process: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    steps: ProcessStep[];
  };
  faqs: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    intro: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    headlineLead: string;
    headlineEmphasis: string;
    intro: string;
    directEmailPrompt: string;
    formTitle: string;
    submitLabel: string;
    projectOptions: string[];
  };
}
