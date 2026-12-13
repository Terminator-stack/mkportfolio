import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsValue } from "@/components/StatsValue";
import { WorkRing } from "@/components/three/WorkRing";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { WhyChooseMe } from "@/components/WhyChooseMe";
import { Roadmap } from "@/components/three/Roadmap";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { QualityBanner } from "@/components/QualityBanner";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <Hero />
        <StatsValue />
        <WorkRing />
        <About />
        <Services />
        <WhyChooseMe />
        <Roadmap />
        <Projects />
        <Testimonials />
        <QualityBanner />
      </main>
      <Footer />
    </>
  );
}
