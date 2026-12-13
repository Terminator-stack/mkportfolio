import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/heroes/PageHero";
import { DeskView } from "@/components/three/DeskView";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <PageHero
          eyebrow="Error 404"
          title={<>This page <span className="text-accent-gradient">isn&apos;t here.</span></>}
          description="The link may be old or mistyped. The projects and everything else are one click away."
          scene={<DeskView scene={{ set: "lost" }} label="A laptop on a desk showing 404" />}
        >
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-white">
            Go home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.07]">
            See projects
          </Link>
        </PageHero>
      </main>
      <Footer />
    </>
  );
}
