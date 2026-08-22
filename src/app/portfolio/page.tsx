import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "SaaS dashboards, AI chatbots, CRM systems, and premium business websites designed and built by Mirsub Khan (Terminator Stack).",
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <PortfolioHero />
        <ProjectGrid />
      </main>
      <Footer />
    </>
  );
}
