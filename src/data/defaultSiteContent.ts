import type { SiteContent } from '../types/siteContent';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brand: {
    name: 'esites.co.uk',
    logoImage: '',
    email: 'hello@esites.co.uk',
    ctaLabel: 'Request a quote',
    copyrightOwner: 'esites.co.uk',
    locationNote: 'Independent UK web design & AI studio',
  },
  heroSlides: [
    {
      id: 'slide-1',
      eyebrow: 'Independent web design studio · Serving UK businesses',
      headlineLead: 'Web design and development for',
      headlineEmphasis: 'businesses.',
      lead: 'A better website makes your offer easy to understand and your next enquiry easy to make. esites.co.uk designs and builds websites, redesigns and focused landing pages for small businesses, service providers and founders.',
      primaryCta: 'Request a quote',
      secondaryCta: 'View example work',
      secondaryHref: '#work',
      note: 'Thoughtful design. Clear next steps.',
      image: '/src/assets/images/preview_big_monkey_1796622759404.jpg',
      imageAlt: 'Preview of a trades business website with service and project imagery',
    },
    {
      id: 'slide-2',
      eyebrow: 'Website design & development',
      headlineLead: 'A website that makes your services',
      headlineEmphasis: 'easy to choose.',
      lead: 'Give visitors a clear introduction to your business, useful routes through your services and a straightforward way to enquire.',
      primaryCta: 'Request a website quote',
      secondaryCta: 'Explore website services',
      secondaryHref: '#websites',
      note: 'Website preview · Business',
      image: '/src/assets/images/preview_avana_ventures_1796622759819.jpg',
      imageAlt: 'Avana Ventures website preview with editorial typography over dark photography',
    },
    {
      id: 'slide-3',
      eyebrow: 'Website redesign',
      headlineLead: 'Bring your website',
      headlineEmphasis: 'up to date.',
      lead: 'When your business has moved on but your website has not, a considered redesign can clarify the message, sharpen the structure and improve the experience on every screen.',
      primaryCta: 'Request a redesign quote',
      secondaryCta: 'See website previews',
      secondaryHref: '#work',
      note: 'Website preview · Professional services',
      image: '/src/assets/images/preview_founders_research_1796622760473.jpg',
      imageAlt: 'Preview of a professional services website with restrained green typography',
    },
    {
      id: 'slide-4',
      eyebrow: 'Landing page design & development',
      headlineLead: 'One focused page.',
      headlineEmphasis: 'One clear next step.',
      lead: 'Give a service launch or campaign its own space. A focused landing page connects the offer, the reasons to trust it and a simple path to enquiry.',
      primaryCta: 'Request a landing page quote',
      secondaryCta: 'Explore landing pages',
      secondaryHref: '#landing-pages',
      note: 'Website preview · Lead generation',
      image: '/src/assets/images/preview_marriage_iq_1796622761914.jpg',
      imageAlt: 'Marriage IQ website preview with a clear guide offer and podcast introduction',
    },
  ],
  essentials: {
    eyebrow: 'The essentials',
    headlineLead: 'Make every visit',
    headlineEmphasis: 'count.',
    points: [
      {
        id: 'ess-1',
        label: '01 / First impression',
        text: 'Look the part from the first glance.',
      },
      {
        id: 'ess-2',
        label: '02 / Clear message',
        text: 'Make what you do easy to understand.',
      },
      {
        id: 'ess-3',
        label: '03 / Next step',
        text: 'Give people a reason to get in touch.',
      },
    ],
  },
  services: {
    eyebrow: 'What we do',
    headlineLead: 'Built around the',
    headlineEmphasis: 'job your website needs to do.',
    intro:
      'From a complete business website to a single campaign page, every design decision should help a visitor find their way to you.',
    featured: [
      {
        id: 'websites',
        indexLabel: 'Websites',
        title: 'Website design & development',
        description:
          'For a new business website or an existing site that no longer reflects your work. We shape the content into a clear journey, design responsive layouts and develop a fast-loading site that makes your services and the next step easy to find.',
        bullets: [
          'New websites with a considered page structure',
          'Website redesigns that bring clarity to your message',
          'Responsive development and enquiry-focused details',
        ],
        ctaLabel: 'Request a website quote',
        projectOption: 'New website',
        caption: 'Website design preview',
        image: '/src/assets/images/preview_mysatech_studio_1796622761521.jpg',
        imageAlt: 'MYSATECH website preview with photography of an interior design project',
      },
      {
        id: 'landing-pages',
        indexLabel: 'Landing pages',
        title: 'Landing page design & development',
        description:
          'When one offer needs its own space, a standalone landing page keeps attention on what matters. For a service launch, lead-generation campaign or focused promotion, we bring the message, evidence and call to action together in a simple enquiry journey.',
        bullets: [
          'One clear proposition for one audience',
          'Purposeful sections that answer likely questions',
          'A direct path from interest to enquiry',
        ],
        ctaLabel: 'Request a landing page quote',
        projectOption: 'Landing page',
        caption: 'Landing page design preview',
        image: '/src/assets/images/preview_marriage_iq_1796622761914.jpg',
        imageAlt: 'Marriage IQ website preview with a focused guide offer and podcast introduction',
      },
    ],
    additionalEyebrow: 'Additional services',
    additionalHeadlineLead: 'More ways to build',
    additionalHeadlineEmphasis: 'what comes next.',
    additionalIntro:
      'From moving an existing website to building a new app, we can discuss the features and support your project needs.',
    additionalCta: 'Discuss another project',
    additionalItems: [
      {
        id: 'add-1',
        title: 'Website maintenance',
        description:
          'Keep pages, imagery and important content current as your business changes.',
      },
      {
        id: 'add-2',
        title: 'E-commerce websites',
        description:
          'Present products clearly and create a straightforward path from browsing to checkout.',
      },
      {
        id: 'add-3',
        title: 'Mobile apps',
        description:
          'Plan and build mobile experiences around the tasks your customers or team need to complete.',
      },
      {
        id: 'add-4',
        title: 'Web apps',
        description:
          'Turn a specific workflow into a browser-based tool, portal or interactive service.',
      },
      {
        id: 'add-5',
        title: 'Hosting & domain setup',
        description:
          'Get help with the technical steps involved in connecting and launching a website.',
      },
      {
        id: 'add-6',
        title: 'Analytics & integrations',
        description:
          'Set up useful measurement and connect forms or tools that support your enquiry process.',
      },
      {
        id: 'add-7',
        title: 'Website migration',
        description:
          'Move content to a new platform or domain with links, redirects and the launch plan considered together.',
      },
    ],
  },
  aiSection: {
    eyebrow: 'AI for small & medium businesses',
    headlineLead: 'We help small and medium businesses',
    headlineEmphasis: 'use AI properly.',
    lead: 'From AI rollouts & staff training to bespoke AI tools, we find where AI can save your business time and money. Then we build it for you.',
    image: '/src/assets/images/ai_sme_workshop_1796622761909.jpg',
    imageAlt: 'Small business team reviewing practical workflow automation diagrams around an oak studio table',
    imageCaption: 'Practical workflow mapping and hands-on team training — tailored to UK SMEs',
    pillars: [
      {
        id: 'ai-p1',
        number: '01.',
        title: 'AI Opportunity Audit',
        description:
          'We spend time inside your real day-to-day workflows — quoting, inbox triage, reporting and admin — to pinpoint exactly where AI saves hours and where traditional software is still better.',
        deliverable: 'Clear cost-benefit roadmap in plain English',
      },
      {
        id: 'ai-p2',
        number: '02.',
        title: 'AI Rollouts & Staff Training',
        description:
          'Practical, role-specific training for your team on ChatGPT, Claude or Microsoft Copilot, paired with a sensible company AI policy, data-privacy guardrails and shared prompt playbooks.',
        deliverable: 'Confident staff adoption without data-leak risks',
      },
      {
        id: 'ai-p3',
        number: '03.',
        title: 'Bespoke AI Tools & Automations',
        description:
          'When off-the-shelf chat boxes are not enough, we build custom browser tools and background automations connected to your CRM, spreadsheets, PDFs and website enquiry flow.',
        deliverable: 'Built, hosted and supported around your stack',
      },
    ],
    useCasesHeading: 'Where AI saves real hours every week',
    useCasesSubheading: 'Select a sector to see practical examples we audit and build for SMEs.',
    useCases: [
      {
        id: 'uc-trades',
        sector: 'Trades & Field Services',
        workflowTitle: 'Faster site-survey quoting & job follow-ups',
        beforeText: 'Site notes, photos and supplier prices typed into Word quotes late in the evening — 45+ minutes per estimate.',
        afterText: 'Voice or bullet-point notes from site turned into branded, itemised draft quotes and follow-up emails in under 4 minutes.',
        toolBuilt: 'Bespoke Quote & Scope Drafter',
        savingSummary: 'Cuts quoting admin by up to 70% while keeping human sign-off',
      },
      {
        id: 'uc-prof',
        sector: 'Professional Services',
        workflowTitle: 'Instant SOP, policy & client-brief answers',
        beforeText: 'Senior staff repeatedly interrupted to locate clauses, past proposals or internal procedures across shared folders.',
        afterText: 'A private company assistant grounded strictly in your approved documents, citing exact page sources in seconds.',
        toolBuilt: 'Private Internal Knowledge Assistant',
        savingSummary: 'Faster onboarding and fewer interruptions across fee-earners',
      },
      {
        id: 'uc-ecom',
        sector: 'E-commerce & Retail',
        workflowTitle: 'Consistent product copy & supplier data clean-up',
        beforeText: 'Messy supplier spreadsheets and hundreds of blank product descriptions delaying new seasonal catalogue launches.',
        afterText: 'Automated enrichment pipeline matching your brand tone of voice, UK sizing specs and clean SEO metadata.',
        toolBuilt: 'Catalogue & Spec Normaliser',
        savingSummary: 'Launches new product ranges in hours instead of weeks',
      },
      {
        id: 'uc-ops',
        sector: 'Operations & Admin',
        workflowTitle: 'Inbox enquiry triage & PDF invoice extraction',
        beforeText: 'Manual copying of enquiry details, supplier PDFs and purchase orders between email, spreadsheets and accounting tools.',
        afterText: 'Structured extraction that checks required fields, flags exceptions for review and routes qualified leads straight to your CRM.',
        toolBuilt: 'Enquiry & Document Triage Pipeline',
        savingSummary: 'Eliminates repetitive copy-paste errors and speeds response times',
      },
    ],
    ctaLabel: 'Book an AI discovery call',
    secondaryCtaLabel: 'Explore AI training & builds',
  },
  work: {
    eyebrow: 'Website previews',
    headlineLead: 'Ideas made',
    headlineEmphasis: 'visible.',
    intro:
      'Explore eight full-page website previews across service, professional and specialist sectors. Each shows a different approach to structure, typography and visual direction.',
    projects: [
      {
        id: 'avana-ventures',
        category: 'Business',
        eyebrow: 'Website preview · Business website',
        title: 'Avana Ventures',
        description:
          'An immersive photographic opening, editorial typography and clear routes through the offer.',
        previewImage: '/src/assets/images/preview_avana_ventures_1796622759819.jpg',
        fullImage: '/src/assets/images/preview_avana_ventures_1796622759819.jpg',
        imageAlt: 'Top of the Avana Ventures website design preview',
        linkLabel: 'View full layout',
      },
      {
        id: 'big-monkey-renovation',
        category: 'Business',
        eyebrow: 'Website preview · Trades website',
        title: 'Big Monkey Renovation',
        description:
          'Project photography and service categories make the work easy to explore.',
        previewImage: '/src/assets/images/preview_big_monkey_1796622759404.jpg',
        fullImage: '/src/assets/images/preview_big_monkey_1796622759404.jpg',
        imageAlt: 'Top of the Big Monkey Renovation website design preview',
        linkLabel: 'View full layout',
      },
      {
        id: 'founders-research-investment',
        category: 'Professional',
        eyebrow: 'Website preview · Professional services website',
        title: 'Founders Research & Investment',
        description:
          'A restrained palette and ordered content make a specialist proposition easier to follow.',
        previewImage: '/src/assets/images/preview_founders_research_1796622760473.jpg',
        fullImage: '/src/assets/images/preview_founders_research_1796622760473.jpg',
        imageAlt: 'Top of the Founders Research & Investment website design preview',
        linkLabel: 'View full layout',
      },
      {
        id: 'helen-popich-harris',
        category: 'Professional',
        eyebrow: 'Website preview · Professional services website',
        title: 'Helen Popich Harris',
        description:
          'A personal introduction and considered typography put the practitioner at the centre.',
        previewImage: '',
        fullImage: '',
        imageAlt: 'Top of the Helen Popich Harris website design preview',
        linkLabel: 'View full layout',
        customTheme: 'helen',
      },
      {
        id: 'greenco',
        category: 'Business',
        eyebrow: 'Website preview · Business website',
        title: 'Greenco',
        description:
          'A vivid visual system brings products, operations and sustainability together.',
        previewImage: '',
        fullImage: '',
        imageAlt: 'Top of the Greenco website design preview',
        linkLabel: 'View full layout',
        customTheme: 'greenco',
      },
      {
        id: 'celtic-bengals',
        category: 'Specialist',
        eyebrow: 'Website preview · Specialist website',
        title: 'Celtic Bengals',
        description:
          'Large photography leads visitors from the story to the available kittens.',
        previewImage: '',
        fullImage: '',
        imageAlt: 'Top of the Celtic Bengals website design preview',
        linkLabel: 'View full layout',
        customTheme: 'celtic',
      },
      {
        id: 'marriage-iq',
        category: 'Specialist',
        eyebrow: 'Website preview · Content and lead-generation website',
        title: 'Marriage IQ',
        description:
          'An editorial layout guides visitors from the podcast to its featured resources.',
        previewImage: '/src/assets/images/preview_marriage_iq_1796622761914.jpg',
        fullImage: '/src/assets/images/preview_marriage_iq_1796622761914.jpg',
        imageAlt: 'Top of the Marriage IQ website design preview',
        linkLabel: 'View full layout',
      },
      {
        id: 'mysatech',
        category: 'Specialist',
        eyebrow: 'Website preview · Architecture and interiors website',
        title: 'MYSATECH',
        description:
          'Warm interior photography and expressive type introduce the studio before a visual project portfolio.',
        previewImage: '/src/assets/images/preview_mysatech_studio_1796622761521.jpg',
        fullImage: '/src/assets/images/preview_mysatech_studio_1796622761521.jpg',
        imageAlt: 'Top of the MYSATECH website design preview',
        linkLabel: 'View full layout',
      },
    ],
  },
  redesignShowcase: {
    eyebrow: 'Before & after redesigns',
    headlineLead: 'See the difference a',
    headlineEmphasis: 'considered redesign makes.',
    intro:
      'Drag the divider or tap Before and After to compare an outdated layout with a clear, modern, mobile-ready redesign.',
    items: [
      {
        id: 'redesign-trades',
        clientLabel: 'Big Monkey Renovation',
        sector: 'Trades & Home Renovations',
        headline: 'From a cramped brochure page to an enquiry-focused showcase',
        summary:
          'Visitors previously struggled to read tiny text or tell which areas were covered. The redesign leads with real project photography, clear service routes and a fast mobile quote path.',
        beforeNotes: [
          'Cluttered 2-row navigation and small unreadable body copy on phones',
          'Stock banners hiding actual renovation craftsmanship',
          'Buried contact details with no clear next step',
        ],
        afterNotes: [
          'Clean visual hierarchy with authentic project photography first',
          'Structured service categories tailored for quick mobile scanning',
          'Direct quote request button visible without hunting',
        ],
        beforeImage: '',
        afterImage: '/src/assets/images/preview_big_monkey_1796622759404.jpg',
        legacyTheme: 'trades',
      },
      {
        id: 'redesign-advisory',
        clientLabel: 'Founders Research & Investment',
        sector: 'Professional Services',
        headline: 'Turning dense PDFs and walls of text into calm authority',
        summary:
          'A complex specialist offer was restructured into scannable pillars, restrained editorial typography and an unmistakable consultation pathway.',
        beforeNotes: [
          'Long unformatted paragraphs with low contrast against busy backgrounds',
          'Slow-loading tables that broke horizontally on mobile screens',
          'Unclear differentiation between core advisory and research reports',
        ],
        afterNotes: [
          'Restrained editorial palette with high-legibility typography',
          'Responsive columns that stack cleanly across mobile and desktop',
          'Clear routes from market insights to direct enquiries',
        ],
        beforeImage: '',
        afterImage: '/src/assets/images/preview_founders_research_1796622760473.jpg',
        legacyTheme: 'advisory',
      },
      {
        id: 'redesign-studio',
        clientLabel: 'MYSATECH Architecture',
        sector: 'Architecture & Interiors',
        headline: 'Letting warm photography and spacing carry the studio brand',
        summary:
          'Replaced a boxed-in legacy template with full-bleed architectural framing, balanced whitespace and touch-friendly project browsing.',
        beforeNotes: [
          'Heavy dark borders and tiny thumbnail galleries with slow popups',
          'Generic template headings that looked like every competitor',
          'Poor tap spacing on mobile menus and project links',
        ],
        afterNotes: [
          'Generous gallery spacing pairing warm imagery with sharp serif headlines',
          'Fast-loading image optimization across every viewport size',
          'Intuitive touch navigation from studio intro to portfolio',
        ],
        beforeImage: '',
        afterImage: '/src/assets/images/preview_mysatech_studio_1796622761521.jpg',
        legacyTheme: 'studio',
      },
    ],
  },
  process: {
    eyebrow: 'How it works',
    headlineLead: 'A clear path from',
    headlineEmphasis: 'first conversation to launch.',
    steps: [
      {
        id: 'step-1',
        number: '01',
        title: 'The brief',
        description:
          'Tell us what you do, who the site is for and what you want it to achieve. We clarify the pages, content and features before quoting.',
      },
      {
        id: 'step-2',
        number: '02',
        title: 'The design',
        description:
          'We turn the brief into a visual direction and page layouts. You review the design and share feedback before development begins.',
      },
      {
        id: 'step-3',
        number: '03',
        title: 'The build',
        description:
          'We develop responsive pages, add your approved content and check the details across common screen sizes.',
      },
      {
        id: 'step-4',
        number: '04',
        title: 'The launch',
        description:
          'After your final review and sign-off, we prepare the site for launch and make sure the key pages and enquiry links work.',
      },
    ],
  },
  faqs: {
    eyebrow: 'Good to know',
    headlineLead: 'Questions before',
    headlineEmphasis: 'we begin.',
    intro:
      'Project scope shapes the quote and schedule. These answers are a useful starting point.',
    items: [
      {
        id: 'faq-1',
        question: 'How is a quote calculated?',
        answer:
          'We quote around the pages, content, design and development your project needs. Share your brief and any existing website so we can suggest a sensible scope.',
      },
      {
        id: 'faq-2',
        question: 'How long will my project take?',
        answer:
          'It depends on the number of pages, required features, content readiness and review time. We can discuss a realistic schedule once the scope is clear.',
      },
      {
        id: 'faq-3',
        question: 'Can you redesign my existing website?',
        answer:
          'Yes. A redesign can improve the structure, look and usability of an existing site. We will review what should be kept, changed or rebuilt.',
      },
      {
        id: 'faq-4',
        question: 'Can I commission only a landing page?',
        answer:
          'Yes. We design and develop standalone landing pages for a specific service, launch or campaign, even if you do not need a full website.',
      },
      {
        id: 'faq-5',
        question: 'Can you migrate my existing website?',
        answer:
          'Yes. We can move your website to a new platform or domain. We will review the current site, content and links, then plan any redirects and launch checks needed for the move.',
      },
      {
        id: 'faq-6',
        question: 'Do you build e-commerce websites and apps?',
        answer:
          'Yes. We can discuss online shops, mobile apps and web apps. Tell us about your products or users, the main tasks they need to complete and any features you have in mind so we can scope the project.',
      },
      {
        id: 'faq-7',
        question: 'What do I need to provide?',
        answer:
          'A short description of your business, your audience, the services or offer to feature, and any existing brand assets are a great start. If you have copy, imagery or a target launch date, include those too.',
      },
      {
        id: 'faq-8',
        question: 'How does your SME AI audit and bespoke build service work?',
        answer:
          'We start with a practical review of where your team spends repetitive hours—such as quoting, inbox triage, reporting or document lookup. From there we recommend either focused staff training on tools you already pay for, or scope and build a dedicated AI tool tailored to your exact workflow.',
      },
    ],
  },
  contact: {
    eyebrow: "Let's talk",
    headlineLead: 'Have a project',
    headlineEmphasis: 'in mind?',
    intro:
      'Share a little about what you need. Send your request through the form and we will reply to the email address you provide.',
    directEmailPrompt: 'Prefer to email directly?',
    formTitle: 'Tell us about your project',
    submitLabel: 'Submit request',
    projectOptions: [
      'New website',
      'Website redesign',
      'Landing page',
      'AI rollout, training or custom tool',
      'Website migration',
      'E-commerce website',
      'Mobile app',
      'Web app',
      'Other service',
    ],
  },
};
