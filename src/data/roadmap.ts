export interface RoadmapStep {
  title: string;
  detail: string;
  /** What happens during the step. */
  work: string[];
  /** What the client holds at the end of the step. */
  outcome: string;
}

/** The route every project takes, shared by the 3D roadmap and its plain-text version. */
export const ROADMAP: RoadmapStep[] = [
  {
    title: "Discovery",
    detail:
      "We talk about your business, the people who will use the product and what is getting in their way today. No code is written until the goal is clear to both of us.",
    work: ["Goals, users and constraints", "Must-have and later features", "Your existing tools and data"],
    outcome: "A short written brief we both agree on",
  },
  {
    title: "Research & Strategy",
    detail:
      "I study competing products and the technical requirements, then choose the architecture and stack that fit your budget and how far you plan to grow.",
    work: ["Competitor and feature review", "Tech stack and architecture", "Scope, milestones and timeline"],
    outcome: "A clear scope with milestones",
  },
  {
    title: "Wireframes",
    detail:
      "Simple layouts show what goes where and how a visitor moves from one screen to the next. Changing a box here takes minutes; changing it after development takes days.",
    work: ["Page structure and navigation", "User flows, step by step", "Phone and desktop layouts"],
    outcome: "Wireframes you can review and change",
  },
  {
    title: "UI Design",
    detail:
      "Colour, type, spacing and motion turn the wireframes into finished screens, with one consistent set of components so every page feels like the same product.",
    work: ["Colours, type and components", "Hover, loading and empty states", "Motion and interaction"],
    outcome: "Approved designs for the key screens",
  },
  {
    title: "Frontend Development",
    detail:
      "I build the interface with React, Next.js and TypeScript. Components are typed and reusable, and every layout works from a small phone up to a wide desktop.",
    work: ["Responsive pages and components", "Forms, validation and states", "Animation that stays smooth"],
    outcome: "A working interface in the browser",
  },
  {
    title: "Backend & AI",
    detail:
      "Secure APIs, sign-in and a well-planned database make the product do real work. Where it adds value, I connect AI features such as chat, summaries or automation.",
    work: ["Database, APIs and sign-in", "Access rules for private data", "AI features and integrations"],
    outcome: "A complete product running on real data",
  },
  {
    title: "Testing & Optimization",
    detail:
      "Each flow is checked on different screen sizes and browsers, then tuned: lighter pages, better search visibility and an interface everyone can use.",
    work: ["Functional and device testing", "Speed, SEO and accessibility", "Fixes and final review with you"],
    outcome: "A tested build, ready to go live",
  },
  {
    title: "Launch & Support",
    detail:
      "The product is deployed to its own address and handed over with documentation. After launch I stay available for fixes, improvements and the features that come next.",
    work: ["Production deployment", "Handover and documentation", "Bug fixes and new features"],
    outcome: "A live product, handover notes and support after launch",
  },
];
