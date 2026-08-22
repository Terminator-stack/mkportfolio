import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have a project in mind? Get in touch with Mirsub Khan (Terminator Stack) about full stack development, AI engineering, SaaS platforms, or CRM dashboards.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <ContactHero />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
