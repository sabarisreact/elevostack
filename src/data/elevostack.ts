export const ELEVOSTACK_BRAND = {
  name: "ElevoStack",
  tagline: "Innovate. Inspire. Grow.",
  subTagline: "Software Engineering, Web, Mobile & AI Studio",
  description:
    "ElevoStack builds reliable custom software, high-speed web applications, mobile apps, and intelligent AI automation tools that help modern businesses scale.",
  email: "hello@elevostack.com",
  phone: "+1 (415) 890-4210",
  location: "San Francisco · London · Remote",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "GitHub", href: "https://github.com/sabarisreact/elevostack" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "X", href: "https://x.com" },
  ],
} as const;

export const ELEVOSTACK_NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#showcase" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
] as const;

export const ELEVOSTACK_MARQUEE_ITEMS = [
  "Custom Software Engineering",
  "Web Platforms & SaaS",
  "iOS & Android Mobile Apps",
  "AI Assistants & Automation",
  "UI/UX Product Design",
  "Cloud & API Integrations",
  "Scalable Architecture",
] as const;

export const ELEVOSTACK_BRAIN_SERVICES = [
  {
    id: "ai-automation",
    label: "AI & Automation",
    summary: "Custom AI assistants, smart search & workflow automation.",
    x: 50,
    y: 12,
  },
  {
    id: "web-platforms",
    label: "Web Platforms",
    summary: "Fast, scalable SaaS apps, websites & customer portals.",
    x: 20,
    y: 33,
  },
  {
    id: "mobile-apps",
    label: "Mobile Apps",
    summary: "Intuitive iOS & Android apps built for daily speed.",
    x: 80,
    y: 28,
  },
  {
    id: "custom-software",
    label: "Custom Software",
    summary: "Tailored internal tools, dashboards & API integrations.",
    x: 21,
    y: 66,
  },
  {
    id: "ui-ux",
    label: "UI/UX Design",
    summary: "Clean product interfaces tested with real users.",
    x: 80,
    y: 57,
  },
  {
    id: "cloud-scale",
    label: "Cloud & Support",
    summary: "Secure hosting, automated testing & 24/7 reliability.",
    x: 64,
    y: 78,
  },
] as const;

export const ELEVOSTACK_PILLARS = [
  {
    index: "01",
    word: "Innovate",
    text: "We design modern software architecture that replaces manual spreadsheets, slow legacy tools, and disconnected workflows.",
  },
  {
    index: "02",
    word: "Inspire",
    text: "Every dashboard, mobile screen, and website is crafted for intuitive clarity so customers and teams adopt it effortlessly.",
  },
  {
    index: "03",
    word: "Grow",
    text: "Clean code, automated cloud delivery, and fast performance ensure your software scales smoothly as user demand grows.",
  },
] as const;

export const ELEVOSTACK_SERVICES = [
  {
    id: "web-engineering",
    number: "01",
    cadence: "4–8 Weeks · Web & SaaS",
    title: "Web Platforms & SaaS Applications",
    summary:
      "Fast, secure company websites, customer portals, and SaaS dashboards engineered to load instantly and scale smoothly on every device.",
    deliverables: ["SaaS & Web Apps", "Client Dashboards", "SEO & Speed Ready"],
  },
  {
    id: "mobile-apps",
    number: "02",
    cadence: "6–10 Weeks · iOS & Android",
    title: "Mobile App Development",
    summary:
      "Cross-platform iPhone and Android applications with real-time sync, offline support, smooth animations, and complete App Store deployment.",
    deliverables: ["iOS & Android", "Real-Time Sync", "App Store Launch"],
  },
  {
    id: "ai-systems",
    number: "03",
    cadence: "3–6 Weeks · Intelligent Software",
    title: "AI Copilots & Business Automation",
    summary:
      "Smart AI assistants connected safely to your business documents, customer support chat, and automated back-office workflows.",
    deliverables: ["AI Support Agents", "Document Search", "Workflow Automation"],
  },
  {
    id: "product-design",
    number: "04",
    cadence: "2–4 Weeks · Product & Cloud",
    title: "UI/UX Product Design & Cloud Ops",
    summary:
      "Interactive clickable prototypes, clean design systems, API integrations, and dependable cloud infrastructure built before launch day.",
    deliverables: ["Interactive Prototypes", "API Integrations", "Cloud Deployment"],
  },
] as const;

export interface ShowcaseItem {
  id: string;
  variant: "web" | "ai" | "editorial";
  tag: string;
  client: string;
  year: string;
  title: string;
  description: string;
  highlights: readonly string[];
  modes: readonly {
    id: string;
    label: string;
    headline: string;
    detail: string;
    metricLabel: string;
    metricValue: string;
  }[];
}

export const ELEVOSTACK_SHOWCASE_ITEMS: readonly ShowcaseItem[] = [
  {
    id: "saas-operations",
    variant: "editorial",
    tag: "Concept Blueprint · FinTech SaaS",
    client: "ElevoStack SaaS Blueprint",
    year: "Architecture",
    title: "Real-Time Revenue & Billing Operations Platform",
    description:
      "A unified web dashboard built to track subscriptions, automate invoicing workflows, and deliver instant analytics without spreadsheet chaos.",
    highlights: ["SaaS Web Platform", "Automated Billing", "Role-Based Access"],
    modes: [
      {
        id: "experience",
        label: "Live Dashboard",
        headline: "Instant Revenue Visibility",
        detail:
          "Interactive charts, quick filters, and live invoice tracking designed to eliminate manual spreadsheet reconciliation.",
        metricLabel: "Workflow Speed",
        metricValue: "4× faster",
      },
      {
        id: "delivery",
        label: "Engineering Scope",
        headline: "End-to-End Web Portal & APIs",
        detail:
          "Clean customer billing portal synced with payment webhooks and instant PDF statement generation.",
        metricLabel: "Target Latency",
        metricValue: "<100ms",
      },
      {
        id: "growth",
        label: "Outcome Focus",
        headline: "Zero Manual Billing Bottlenecks",
        detail:
          "Streamlined monthly close cycles with automated reconciliation checks and multi-currency tracking.",
        metricLabel: "Manual Work Cut",
        metricValue: "80%+",
      },
    ],
  },
  {
    id: "mobile-ai-companion",
    variant: "ai",
    tag: "Concept Blueprint · Mobile & AI",
    client: "ElevoStack Mobile Blueprint",
    year: "iOS & Android",
    title: "Cross-Platform Mobile App & Smart AI Copilot",
    description:
      "An iOS and Android companion experience that sends live field updates, answers team questions from company manuals, and works offline.",
    highlights: ["iOS & Android App", "AI Voice & Chat", "Offline Sync"],
    modes: [
      {
        id: "experience",
        label: "Mobile App",
        headline: "Built for Fast Field Decisions",
        detail:
          "Clean cards, instant push updates, and one-tap task completion tuned for busy mobile teams.",
        metricLabel: "Frame Target",
        metricValue: "60fps",
      },
      {
        id: "delivery",
        label: "AI Copilot",
        headline: "Verified Answers in Seconds",
        detail:
          "Staff ask plain questions inside the app and get immediate guidance pulled directly from approved company guides.",
        metricLabel: "Source Linked",
        metricValue: "100%",
      },
      {
        id: "growth",
        label: "Reliability",
        headline: "Always Synced Across Devices",
        detail:
          "Works seamlessly offline and reconciles automatically the moment cellular connectivity returns.",
        metricLabel: "Sync Readiness",
        metricValue: "24/7",
      },
    ],
  },
  {
    id: "enterprise-portal",
    variant: "web",
    tag: "Concept Blueprint · Client Portal",
    client: "ElevoStack Portal Blueprint",
    year: "Enterprise",
    title: "Unified Client Portal & Automated Dispatch Suite",
    description:
      "A single connected software hub where clients track orders, approve quotes, and integrate live status updates into their existing tools.",
    highlights: ["Client Portal", "Live Tracking API", "Design System"],
    modes: [
      {
        id: "experience",
        label: "Client Portal",
        headline: "Self-Serve Approvals & Tracking",
        detail:
          "Users check live milestones, sign quotes, and download reports from one streamlined browser screen.",
        metricLabel: "Onboarding",
        metricValue: "Minutes",
      },
      {
        id: "delivery",
        label: "System Speed",
        headline: "Consistent UI Across Modules",
        detail:
          "Shared component library keeps web, admin, and partner portals uniform while speeding up new feature launches.",
        metricLabel: "UI Consistency",
        metricValue: "100%",
      },
      {
        id: "growth",
        label: "Scale",
        headline: "Automated API Integrations",
        detail:
          "Connects ERP and inventory tools cleanly to remove repetitive manual data entry across teams.",
        metricLabel: "Automation Ready",
        metricValue: "End-to-End",
      },
    ],
  },
] as const;

export const ELEVOSTACK_PROCESS_STEPS = [
  {
    step: "01",
    title: "Scope & Architecture",
    detail: "We map your product goals, user flows, and technical roadmap clearly.",
  },
  {
    step: "02",
    title: "Prototype & UI Design",
    detail: "Interactive clickable screens let you test the exact look and flow early.",
  },
  {
    step: "03",
    title: "Build & QA Testing",
    detail: "Weekly demos as our engineers ship fast web, mobile, and AI software.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    detail: "Smooth cloud rollout, team training, and ongoing engineering support.",
  },
] as const;

export const ELEVOSTACK_STATS = [
  {
    value: 99,
    suffix: "+",
    label: "Performance Target",
    note: "Sub-second web & app responsiveness",
  },
  {
    value: 99,
    suffix: ".9%",
    label: "Uptime Architecture",
    note: "Cloud infrastructure with automated monitoring",
  },
  {
    value: 24,
    suffix: "h",
    label: "Direct Response",
    note: "Direct access to the engineers building your product",
  },
  {
    value: 100,
    suffix: "%",
    label: "Full Code Ownership",
    note: "Clean custom IP delivered directly to your team",
  },
] as const;

export const ELEVOSTACK_FAQS = [
  {
    question: "What does ElevoStack build?",
    answer:
      "ElevoStack designs and engineers custom web platforms, SaaS applications, cross-platform iOS and Android mobile apps, AI copilots and workflow automations, and scalable cloud backends tailored to business workflows.",
  },
  {
    question: "How long does a typical ElevoStack software project take?",
    answer:
      "UI/UX prototypes and cloud foundations typically take 2–4 weeks, AI copilots and workflow automations take 3–6 weeks, web platforms and SaaS applications take 4–8 weeks, and full iOS & Android mobile releases take 6–10 weeks depending on scope.",
  },
  {
    question: "Who owns the source code and intellectual property?",
    answer:
      "You retain 100% ownership of your source code, design systems, documentation, and cloud repositories. Clean, well-documented repositories are handed directly to your team.",
  },
  {
    question: "Can ElevoStack integrate AI safely with our existing tools and documents?",
    answer:
      "Yes. ElevoStack builds grounded AI assistants and workflow automations that connect securely to your approved company documents, APIs, and CRM tools with role-based access controls.",
  },
  {
    question: "How do we start a project with ElevoStack?",
    answer:
      "Share your goals using the project enquiry form below or email hello@elevostack.com. An engineering lead replies within one business day to map scope, architecture, timeline, and budget options.",
  },
] as const;
