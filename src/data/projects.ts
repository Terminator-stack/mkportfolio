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
  gallery: { alt: string; src?: string }[];
  /** Desktop screenshot (16:10) shown in cards and the case-study hero. */
  cover?: string;
  /** Phone screenshot shown beside the cover. */
  mobile?: string;
  /** Tall full-page capture that pans inside the browser frame on hover. */
  fullPage?: string;
  /** Short address shown in the mock browser bar. */
  displayUrl?: string;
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
  "Business & E-commerce",
  "Developer Tools",
] as const;

export const PROJECTS: CaseStudy[] = [
  {
    slug: "instaleadflow",
    title: "INSTALeadFlow",
    subtitle: "Geo-Accurate Instagram Lead Generation SaaS",
    category: "AI & Intelligent Systems",
    year: "2025",
    role: "Full Stack Developer",
    tint: "from-orange-600/50 via-rose-950/40",
    tags: ["Lead Generation", "Supabase", "Apify", "Row Level Security", "JavaScript"],
    liveUrl: "https://instaleadflow.vercel.app/",
    displayUrl: "instaleadflow.vercel.app",
    cover: "/projects/instaleadflow/cover.jpg",
    featured: true,
    problem:
      "Agencies and freelancers waste hours scrolling Instagram for prospects, and most scraping tools return a mix of countries, missing contact details and duplicate profiles.",
    solution:
      "INSTALeadFlow turns a keyword, city and country into a clean list of Instagram leads with phones, emails and websites. Every lead is geofenced to the target country, scored 0–100 for relevance and stored per user behind Supabase Row Level Security.",
    process: [
      "Built a geo engine that writes localized search queries for the keyword, city and country.",
      "Chained three scraping stages: Google results, Instagram profile enrichment and website contact lookup, running the last two in parallel.",
      "Excluded any lead carrying another country’s dialing code, domain or city instead of padding results.",
      "Added Supabase email/password auth with Row Level Security so every account only sees its own leads.",
      "Shipped a separate admin portal for plans, trials, Easypaisa payment approval and API-key rotation.",
    ],
    technology: ["JavaScript", "Supabase", "PostgreSQL", "Apify", "Row Level Security", "Vercel"],
    architecture: [
      "Frontend: Responsive dashboard from 320px phones to 4K desktops",
      "Pipeline: SERP search → profile enrichment → website contact scraping",
      "Data: Supabase Postgres with RLS multi-tenant isolation",
    ],
    results: [
      { label: "Lead relevance score", value: "0–100" },
      { label: "Leads per Pro search", value: "60" },
      { label: "Scraping stages", value: "3" },
    ],
    gallery: [
      { alt: "INSTALeadFlow dashboard overview", src: "/projects/instaleadflow/cover.jpg" },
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
    subtitle: "Custom Minecraft Launcher with Mods, Profiles & an AI Companion",
    category: "Gaming & Software",
    year: "2024",
    role: "Desktop Software & Web Developer",
    tint: "from-violet-700/50 via-indigo-950/40",
    tags: ["Game Launcher", "Minecraft", "Desktop Software", "Forge & Fabric", "Next.js"],
    liveUrl: "https://swordyslauncher.vercel.app/",
    displayUrl: "swordyslauncher.vercel.app",
    cover: "/projects/swordyslauncher/cover.jpg",
    mobile: "/projects/swordyslauncher/mobile.jpg",
    fullPage: "/projects/swordyslauncher/full.jpg",
    featured: true,
    problem:
      "Minecraft players juggle versions, mod loaders and broken mod folders before they can even start playing, and most launchers feel dated and heavy.",
    solution:
      "Swordy's Launcher is a Windows launcher that handles versions, Forge and Fabric profiles and mods for you, with a PvP practice partner, an AI companion, cross-device friends and an FPS boost, plus a web portal for downloads.",
    process: [
      "Mapped the Minecraft version, mod-loader and profile structures the launcher has to manage.",
      "Designed a dark gaming UI with a home screen, profiles, mods and tools in one sidebar.",
      "Built Forge and Fabric profile management so each setup keeps its own mods.",
      "Added a PvP trainer, an AI friend and cross-device friends inside the launcher.",
      "Shipped a Next.js landing page with downloads, features, FAQ and community links.",
    ],
    technology: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Windows desktop", "Vercel"],
    architecture: [
      "Launcher: Windows 10/11 64-bit client with profile isolation",
      "Mods: Forge & Fabric profiles with per-profile mod folders",
      "Web: Next.js portal for downloads, features and FAQ",
    ],
    results: [
      { label: "Mod loaders supported", value: "2" },
      { label: "Current beta", value: "v1.2.8" },
      { label: "Platform", value: "Windows" },
    ],
    gallery: [
      { alt: "Swordy's Launcher landing page with the launcher screenshot", src: "/projects/swordyslauncher/cover.jpg" },
      { alt: "Swordy's Launcher on a phone", src: "/projects/swordyslauncher/mobile.jpg" },
    ],
  },
  {
    slug: "droplink",
    title: "DropLink",
    subtitle: "Peer-to-Peer File & Text Sharing Between Devices",
    category: "Developer Tools",
    year: "2026",
    role: "Full Stack Developer",
    tint: "from-teal-600/50 via-teal-950/40",
    tags: ["WebRTC", "Next.js", "TypeScript", "Supabase Realtime", "File Sharing"],
    liveUrl: "https://air-for-share-beta.vercel.app",
    displayUrl: "air-for-share-beta.vercel.app",
    cover: "/projects/droplink/cover.jpg",
    mobile: "/projects/droplink/mobile.jpg",
    featured: true,
    problem:
      "Moving a file or a link from a phone to a laptop still means emailing yourself, logging into a chat app or hunting for a cable.",
    solution:
      "DropLink opens a shared room automatically for devices on the same Wi-Fi, or lets any device join with a 6-digit code or QR link. Text syncs instantly and files travel device-to-device over encrypted WebRTC, with short-lived cloud storage as a fallback.",
    process: [
      "Matched devices on the same public network into one shared room automatically.",
      "Built WebRTC DataChannel transfers with 16 KB chunks and backpressure control.",
      "Saved large incoming files to disk with the Origin Private File System.",
      "Added SSE and polling signaling, with Supabase Realtime for lower latency.",
      "Set uploaded files to expire 30 minutes after last access.",
    ],
    technology: ["Next.js", "TypeScript", "WebRTC", "Supabase", "Vercel KV", "Cloudflare R2", "Tailwind CSS"],
    architecture: [
      "Rooms: network-matched boards, 6-digit codes and QR deep links",
      "Transfer: encrypted WebRTC DataChannels with chunking & backpressure",
      "Storage: R2 / Vercel Blob fallback with 30-minute expiry",
    ],
    results: [
      { label: "Per-file P2P limit", value: "2 GB" },
      { label: "Auto-cleanup", value: "30 min" },
      { label: "Logins required", value: "0" },
    ],
    gallery: [
      { alt: "DropLink shared transfer room", src: "/projects/droplink/cover.jpg" },
      { alt: "DropLink on a phone", src: "/projects/droplink/mobile.jpg" },
    ],
  },
  {
    slug: "stockroom",
    title: "Stockroom",
    subtitle: "Inventory, Sales & Profit Manager for Small Shops",
    category: "Business & E-commerce",
    year: "2026",
    role: "Product Designer & Developer",
    tint: "from-amber-500/50 via-orange-950/40",
    tags: ["Inventory", "Dashboard", "Charts", "JavaScript", "Live Demo"],
    liveUrl: "https://stockroom-demo-hazel.vercel.app",
    displayUrl: "stockroom-demo-hazel.vercel.app",
    cover: "/projects/stockroom/cover.jpg",
    mobile: "/projects/stockroom/mobile.jpg",
    featured: true,
    problem:
      "Small shops track stock in notebooks and spreadsheets, so they find out something is sold out only when a customer asks for it.",
    solution:
      "Stockroom shows stock value, sales activity, healthy and low stock, and a replenishment queue ranked by how soon each product runs out. Anyone can try the full app in a 10-minute live demo that saves nothing.",
    process: [
      "Designed an overview that answers “what is moving and what needs a restock” at a glance.",
      "Built 7-day, 4-week and 6-month sales charts.",
      "Ranked products by days of cover with suggested reorder amounts.",
      "Added suppliers, purchases, expenses, activity and reports sections.",
      "Packaged a single-file demo with a 10-minute timer for visitors.",
    ],
    technology: ["JavaScript", "HTML5", "CSS3", "Charts", "Vercel"],
    architecture: [
      "Overview: stock value, sales activity and stock health",
      "Operations: inventory, purchases, sales, suppliers and expenses",
      "Demo: one static HTML file with a 10-minute session",
    ],
    results: [
      { label: "App sections", value: "8" },
      { label: "Demo per visitor", value: "10 min" },
      { label: "Build steps", value: "0" },
    ],
    gallery: [
      { alt: "Stockroom inventory overview", src: "/projects/stockroom/cover.jpg" },
      { alt: "Stockroom on a phone", src: "/projects/stockroom/mobile.jpg" },
    ],
  },
  {
    slug: "ledgerly",
    title: "Ledgerly",
    subtitle: "Private Budget Planner for Web, Offline & Desktop",
    category: "Productivity & Career",
    year: "2026",
    role: "Full Stack & Desktop Developer",
    tint: "from-stone-500/50 via-stone-950/40",
    tags: ["Personal Finance", "Electron", "Google Drive API", "PWA", "Encryption"],
    cover: "/projects/ledgerly/cover.jpg",
    displayUrl: "Ledgerly-Budget-Planner.html",
    featured: false,
    problem:
      "Budget apps want your bank login and keep your data on their servers, while spreadsheets are fiddly on a phone and easy to break.",
    solution:
      "Ledgerly is a household budget planner that keeps the plan yours. The web edition saves to one file in your own Google Drive, the desktop app is fully offline with password-protected accounts, and a single-file HTML edition runs with no server at all.",
    process: [
      "Built 20+ planner tools: budgets, bills, goals, debt payoff, net worth and monthly reviews.",
      "Saved the web edition to the user’s own Drive with the limited drive.file scope.",
      "Encrypted desktop accounts and backups with PBKDF2-SHA-256 and AES-256-GCM.",
      "Packaged an Electron desktop app for Windows, macOS and Linux.",
      "Added bank CSV import and readable CSV copies for Google Sheets.",
    ],
    technology: ["JavaScript", "Electron", "Firebase Auth", "Google Drive API", "IndexedDB", "PWA"],
    architecture: [
      "Web: Google sign-in, planner file in the user's own Drive",
      "Desktop: offline Electron app with encrypted local accounts",
      "Offline HTML: one file, local folder sync and Excel export",
    ],
    results: [
      { label: "Editions", value: "3" },
      { label: "Planner tools", value: "20+" },
      { label: "Ledgerly servers", value: "0" },
    ],
    gallery: [{ alt: "Ledgerly sign-up screen", src: "/projects/ledgerly/cover.jpg" }],
  },
  {
    slug: "cv-craft",
    title: "CV Craft",
    subtitle: "Résumé Builder with Live Preview & PDF Export",
    category: "Productivity & Career",
    year: "2024",
    role: "Frontend Developer",
    tint: "from-rose-600/50 via-rose-950/40",
    tags: ["Résumé Builder", "Live Preview", "PDF Export", "JavaScript", "ATS"],
    liveUrl: "https://cv-craft-rho.vercel.app/",
    displayUrl: "cv-craft-rho.vercel.app",
    cover: "/projects/cv-craft/cover.jpg",
    mobile: "/projects/cv-craft/mobile.jpg",
    fullPage: "/projects/cv-craft/full.jpg",
    featured: false,
    problem:
      "Job seekers fight with word-processor layouts, and badly formatted résumés are hard for applicant-tracking systems to read.",
    solution:
      "CV Craft puts an editable form next to a formatted A4 preview that updates as you type. It includes templates, design controls, an ATS score, a one-page fit mode, a QR code to your portfolio and print-ready PDF export, all in the browser.",
    process: [
      "Split the screen into a structured form and a live A4 document preview.",
      "Added templates, colours, textures and layout controls in a top toolbar.",
      "Built a one-page fit mode that tightens spacing to keep the CV on one page.",
      "Added an ATS score, profile photo and portfolio QR code.",
      "Tuned print styles for clean PDF export, with undo, redo and zoom.",
    ],
    technology: ["HTML5", "CSS3", "JavaScript", "Print CSS", "Vercel"],
    results: [
      { label: "Page format", value: "A4" },
      { label: "Sign-up needed", value: "0" },
      { label: "Runs in the browser", value: "100%" },
    ],
    gallery: [
      { alt: "CV Craft editor with live preview", src: "/projects/cv-craft/cover.jpg" },
      { alt: "CV Craft on a phone", src: "/projects/cv-craft/mobile.jpg" },
    ],
  },
  {
    slug: "fiile-x",
    title: "Fiile-X",
    subtitle: "Privacy-First File Converter & Everyday Calculators",
    category: "Developer Tools",
    year: "2024",
    role: "Frontend Developer",
    tint: "from-cyan-600/50 via-neutral-950/40",
    tags: ["File Converter", "PDF Tools", "Client-Side", "JavaScript", "Privacy"],
    liveUrl: "https://fiile-x.vercel.app/",
    displayUrl: "fiile-x.vercel.app",
    cover: "/projects/fiile-x/cover.jpg",
    mobile: "/projects/fiile-x/mobile.jpg",
    fullPage: "/projects/fiile-x/full.jpg",
    featured: false,
    problem:
      "Most free converters are full of ads and make you upload private documents to someone else's server.",
    solution:
      "Fiile-X converts images, PDFs and Word files directly in the browser, so files never leave the device. It also bundles 25+ everyday tools — calculators, a JSON formatter, Base64, QR and password generators, an image cropper and more — in one clean dashboard.",
    process: [
      "Picked the file jobs people need most: image formats, image to PDF, PDF to image and Word to PDF.",
      "Ran every conversion client-side with browser libraries, with no uploads.",
      "Added PDF page rotation and per-page JPG/PNG export.",
      "Designed an ad-free dark dashboard with one card per tool.",
      "Added calculators, text tools, JSON/CSS/HTML minifiers, QR and password generators.",
    ],
    technology: ["HTML5", "CSS3", "JavaScript", "PDF.js", "pdf-lib", "jsPDF", "Mammoth.js", "Vercel"],
    results: [
      { label: "Tools in one place", value: "25+" },
      { label: "Files uploaded", value: "0" },
      { label: "Processing", value: "100% Local" },
    ],
    gallery: [
      { alt: "Fiile-X tool dashboard", src: "/projects/fiile-x/cover.jpg" },
      { alt: "Fiile-X on a phone", src: "/projects/fiile-x/mobile.jpg" },
    ],
  },
  {
    slug: "aster-moss",
    title: "Aster & Moss",
    subtitle: "Editorial Skincare Storefront",
    category: "Business & E-commerce",
    year: "2026",
    role: "Web Designer & Developer",
    tint: "from-orange-400/40 via-emerald-950/40",
    tags: ["E-commerce", "Storefront", "Editorial Design", "HTML & CSS", "Responsive"],
    liveUrl: "https://skincare-two-blush.vercel.app",
    displayUrl: "skincare-two-blush.vercel.app",
    cover: "/projects/aster-moss/cover.jpg",
    mobile: "/projects/aster-moss/mobile.jpg",
    fullPage: "/projects/aster-moss/full.jpg",
    featured: false,
    problem:
      "Small-batch beauty brands need a store that feels as considered as their products, not a generic theme.",
    solution:
      "Aster & Moss is a hand-built storefront with a split hero, an ingredient marquee, a product catalog, a step-by-step skincare ritual guide and an editorial journal, in a soft sage and terracotta palette.",
    process: [
      "Set an editorial type system with a serif display face and generous spacing.",
      "Illustrated the hero with product bottles in the brand palette.",
      "Built shop, ritual and journal pages that share one layout system.",
      "Added a scrolling marquee, bag counter and hover micro-interactions.",
      "Made every page responsive from phones to wide desktops.",
    ],
    technology: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    results: [
      { label: "Pages", value: "4" },
      { label: "Frameworks", value: "0" },
      { label: "Mobile-first layout", value: "100%" },
    ],
    gallery: [
      { alt: "Aster & Moss homepage", src: "/projects/aster-moss/cover.jpg" },
      { alt: "Aster & Moss on a phone", src: "/projects/aster-moss/mobile.jpg" },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured && p.cover);

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
