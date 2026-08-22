export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  tint: string;
  tags: string[];
  problem: string;
  solution: string;
  process: string[];
  technology: string[];
  results: { label: string; value: string }[];
  gallery: { alt: string }[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  architecture?: string[];
}

export const FILTERS = [
  "All",
  "AI & Intelligent Systems",
  "SaaS & Automation",
  "Gaming & Software",
  "Productivity & Career",
  "Developer Tools",
] as const;

export const PROJECTS: CaseStudy[] = [
  {
    slug: "instaleadflow",
    title: "INSTALeadFlow",
    subtitle: "AI-Powered Instagram Lead Generation Platform",
    category: "AI & Intelligent Systems",
    year: "2025",
    role: "Full Stack & AI Engineer",
    tint: "from-purple-700/50 via-purple-950/40",
    tags: ["AI Lead Generation", "Next.js", "Automation", "TypeScript", "Python"],
    liveUrl: "https://instaleadflow.vercel.app/",
    githubUrl: "https://github.com/Terminator-stack",
    featured: true,
    problem:
      "Modern marketing teams and businesses waste hundreds of hours manually identifying, qualifying, and engaging potential leads on Instagram without intent signals or structured conversion tracking.",
    solution:
      "Engineered INSTALeadFlow, an intelligent lead discovery and outreach automation platform. It uses custom AI agents to analyze social signals, score potential leads in real time, and streamline outreach campaigns while maintaining safety and high response rates.",
    process: [
      "Audited lead discovery workflows to map high-converting audience intent signals.",
      "Designed a real-time lead ingestion and qualification pipeline using AI intent scoring.",
      "Built a modern, responsive Next.js frontend dashboard with live campaign metrics.",
      "Implemented secure API endpoints and queue systems to handle automated message queuing.",
      "Deployed on Vercel with zero-downtime integration and end-to-end data safety scoping.",
    ],
    technology: [
      "Next.js",
      "TypeScript",
      "AI Agents",
      "Node.js",
      "Tailwind CSS",
      "REST APIs",
      "Vercel",
    ],
    architecture: [
      "Frontend: Next.js App Router & Tailwind CSS",
      "AI Pipeline: Multi-stage Intent Classifier & Lead Scorer",
      "Backend: Scalable API Queue & Webhook Event Handler",
    ],
    results: [
      { label: "Lead Discovery Speed", value: "8x" },
      { label: "Lead Qualification Accuracy", value: "94%" },
      { label: "Outreach Time Saved", value: "25h" },
    ],
    gallery: [
      { alt: "INSTALeadFlow AI Lead Discovery Dashboard Overview" },
      { alt: "AI Intent Qualification & Lead Scoring Interface" },
      { alt: "Automated Campaign & Analytics Metrics Panel" },
    ],
  },
  {
    slug: "producthunt-ai-engine",
    title: "ProductHunt AI Engine",
    subtitle: "Multi-Marketplace AI Product Intelligence & Discovery",
    category: "AI & Intelligent Systems",
    year: "2025",
    role: "Lead Software & AI Architect",
    tint: "from-amber-700/50 via-neutral-950/40",
    tags: ["OpenRouter AI", "Marketplace Intelligence", "Data Processing", "Next.js", "Python"],
    liveUrl: "https://github.com/Terminator-stack",
    githubUrl: "https://github.com/Terminator-stack",
    featured: true,
    problem:
      "E-commerce sellers, buyers, and product researchers must manually search across fragmented platforms (Amazon, eBay, TikTok Shop, Temu) to compare products, match identical items, and analyze price trends.",
    solution:
      "Built a deep product research engine powered by OpenRouter AI agents. It performs real-time multi-platform data acquisition, exact product matching across major marketplaces, automated price history tracking, and market opportunity scoring.",
    process: [
      "Architected multi-marketplace data acquisition pipelines covering Amazon, eBay, TikTok Shop, and Temu.",
      "Integrated OpenRouter LLM orchestration for automated product entity extraction and matching.",
      "Built price-comparison and marketplace signal normalization algorithms.",
      "Created an intuitive product intelligence interface for fast searching and deep reporting.",
      "Optimized query response times through efficient caching and async processing.",
    ],
    technology: [
      "Next.js",
      "OpenRouter AI",
      "Python",
      "TypeScript",
      "Marketplace APIs",
      "Tailwind CSS",
      "Vercel",
    ],
    architecture: [
      "Data Engine: Multi-source Marketplace Scrapers & API Aggregators",
      "AI Layer: OpenRouter LLM Entity Resolution & Price Predictor",
      "Interface: High-speed Product Discovery Dashboard",
    ],
    results: [
      { label: "Marketplace Data Sources", value: "4+" },
      { label: "Product Matching Precision", value: "98%" },
      { label: "Research Time Reduction", value: "-90%" },
    ],
    gallery: [
      { alt: "ProductHunt AI Multi-Marketplace Search & Match Dashboard" },
      { alt: "Cross-Platform Price Comparison & Opportunity Score View" },
      { alt: "AI Product Intelligence Analytics & Market Insights" },
    ],
  },
  {
    slug: "swordyslauncher",
    title: "Swordy's Launcher",
    subtitle: "Custom Minecraft Game Launcher & Mod Management Software",
    category: "Gaming & Software",
    year: "2024",
    role: "Desktop Software & Web Developer",
    tint: "from-emerald-700/50 via-neutral-950/40",
    tags: ["Game Launcher", "Minecraft", "Desktop Software", "Next.js", "Tailwind CSS"],
    liveUrl: "https://swordyslauncher.vercel.app/",
    githubUrl: "https://github.com/Terminator-stack",
    featured: true,
    problem:
      "Minecraft players and modders experience frequent crashes, complex manual mod pack installations, and lack lightweight, responsive software launchers tailored for custom gaming communities.",
    solution:
      "Developed Swordy's Launcher, a dedicated gaming software platform that provides one-click mod pack installations, custom instance isolation, launch parameter tuning, and client performance optimizations.",
    process: [
      "Analyzed game client launching specifications and mod registry structures.",
      "Designed an ergonomic dark-themed gaming desktop UI with fluid motion interactions.",
      "Implemented instant mod download, verification, and dependency management logic.",
      "Built instance management for saving separate game configurations and profiles.",
      "Shipped web landing showcase and client launcher distribution system.",
    ],
    technology: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Game Client APIs",
      "Tailwind CSS",
      "Vercel",
    ],
    architecture: [
      "Client UI: Framer Motion & Responsive Dark Gaming Theme",
      "Mod Manager: Automated Hash Verification & Dependency Resolver",
      "Distribution: Vercel Web Portal & Client Downloader",
    ],
    results: [
      { label: "Mod Installation Time", value: "1-Click" },
      { label: "Client Launch Stability", value: "99.9%" },
      { label: "User Onboarding Ease", value: "10/10" },
    ],
    gallery: [
      { alt: "Swordy's Launcher Main Interface & Game Launch Screen" },
      { alt: "Custom Modpack Explorer & 1-Click Installer" },
      { alt: "Game Instance Profile & Settings Manager" },
    ],
  },
  {
    slug: "cv-craft",
    title: "CV Craft",
    subtitle: "ATS-Optimized Resume Builder & Career Platform",
    category: "Productivity & Career",
    year: "2024",
    role: "Full Stack Developer",
    tint: "from-blue-700/50 via-blue-950/40",
    tags: ["ATS Resume Builder", "Next.js", "PDF Generator", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://cv-craft-rho.vercel.app/",
    githubUrl: "https://github.com/Terminator-stack",
    featured: false,
    problem:
      "Job applicants often get filtered out by Applicant Tracking Systems (ATS) due to poor document formatting, non-standard section tags, or lack of tailored keyword optimization.",
    solution:
      "Created CV Craft, a streamlined resume builder that produces ATS-compliant PDF resumes with customizable professional templates, real-time live previews, and keyword optimization feedback.",
    process: [
      "Researched ATS parsing algorithms to establish clean layout rules and standard headers.",
      "Designed a real-time WYSIWYG resume editor with instant live document rendering.",
      "Built client-side PDF export logic ensuring pixel-perfect printable typography.",
      "Added customizable color palettes and section order controls.",
      "Deployed responsive web app optimized for mobile editing and fast export.",
    ],
    technology: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Hook Form",
      "PDF Generation Engine",
      "Vercel",
    ],
    results: [
      { label: "ATS Parse Rate Compliance", value: "100%" },
      { label: "PDF Export Speed", value: "<1s" },
      { label: "User Satisfaction", value: "99%" },
    ],
    gallery: [
      { alt: "CV Craft Builder Interface with Real-Time Preview" },
      { alt: "ATS Section Customizer & Resume Template Picker" },
      { alt: "Export Options & ATS Score Checker" },
    ],
  },
  {
    slug: "fiile-x",
    title: "Fiile-X",
    subtitle: "High-Performance Web File Utility & Converter",
    category: "Developer Tools",
    year: "2024",
    role: "Frontend & Systems Developer",
    tint: "from-cyan-700/50 via-neutral-950/40",
    tags: ["Developer Tool", "File Utility", "WebAssembly", "Next.js", "TypeScript"],
    liveUrl: "https://fiile-x.vercel.app/",
    githubUrl: "https://github.com/Terminator-stack",
    featured: false,
    problem:
      "Developers and digital creators frequently need fast, secure file conversion tools, but existing web utilities are clogged with intrusive ads or force private files onto remote servers.",
    solution:
      "Built Fiile-X, a clean, high-performance web file utility that executes client-side and browser-optimized file transformations for documents, code, images, and media securely with zero server uploads required.",
    process: [
      "Identified top document and media file conversion bottlenecks for web users.",
      "Implemented client-side browser processing pipelines for privacy-first operations.",
      "Designed a minimalist, ad-free developer-focused user experience.",
      "Optimized drag-and-drop batch file processing for speed and low memory usage.",
      "Deployed on Vercel with instant global edge delivery.",
    ],
    technology: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Browser Web APIs",
      "Vercel",
    ],
    results: [
      { label: "File Conversion Privacy", value: "100% Local" },
      { label: "Supported Conversions", value: "15+" },
      { label: "Processing Latency", value: "Instant" },
    ],
    gallery: [
      { alt: "Fiile-X Web Utility Clean Converter UI" },
      { alt: "Drag-and-Drop Batch File Processing Screen" },
      { alt: "Conversion Options & Instant Download Panel" },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
