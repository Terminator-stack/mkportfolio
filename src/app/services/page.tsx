import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceExplorer } from "@/components/services/ServiceExplorer";
import { Roadmap } from "@/components/three/Roadmap";
import { ToolStack } from "@/components/ToolStack";
import { FAQAccordion } from "@/components/services/FAQAccordion";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI development, SaaS web products, desktop game software, developer tools, and scalable full-stack engineering delivered by Mirsub Khan.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <ServicesHero />
        <ServiceExplorer />
        <Roadmap />
        <ToolStack />
        <FAQAccordion />
        <CallToAction title="Have a project in mind?" text="Let's talk about how I can bring it to life, end to end." second={{ href: "/portfolio", label: "See results" }} />
      </main>
      <Footer />
    </>
  );
}
