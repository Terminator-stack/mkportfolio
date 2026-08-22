import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsValue } from "@/components/StatsValue";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { WhyChooseMe } from "@/components/WhyChooseMe";
import { Process } from "@/components/Process";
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
        <About />
        <Services />
        <WhyChooseMe />
        <Process />
        <Projects />
        <Testimonials />
        <QualityBanner />
      </main>
      <Footer />
    </>
  );
}
