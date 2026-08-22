import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceExplorer } from "@/components/services/ServiceExplorer";
import { Process } from "@/components/Process";
import { ToolStack } from "@/components/ToolStack";
import { FAQAccordion } from "@/components/services/FAQAccordion";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services — Mirsub Javed",
  description:
    "AI development, SaaS web products, desktop game software, developer tools, and scalable full-stack engineering delivered by Mirsub Javed.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <ServicesHero />
        <ServiceExplorer />
        <Process />
        <ToolStack />
        <FAQAccordion />
        <ServicesCTA />
      </main>
      <Footer />
    </>
  );
}
