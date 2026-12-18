import type { Metadata, Viewport } from "next";
import { Inter, Geist, Instrument_Serif, Anton, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PageMotion } from "@/components/PageMotion";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { TIER_SCRIPT } from "@/lib/tier";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Only the fonts of the first screen are preloaded; the rest arrive without holding it up.
const geist = Geist({
  preload: false,
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const mono = JetBrains_Mono({
  preload: false,
  variable: "--font-mono-ui",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_NAME = "Mirsub Khan — Portfolio";
const SITE_TITLE =
  "Mirsub Khan | Full-Stack Developer & Software Engineer";
const SITE_DESCRIPTION =
  "Building scalable web experiences, high-performance web applications, and modern digital products by Mirsub Khan, based in Karachi, Pakistan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Mirsub Khan",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Mirsub Khan",
    "Full Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React Developer Karachi",
    "Web Application Development",
    "SaaS Development",
    "Dashboard Development",
  ],
  authors: [{ name: "Mirsub Khan", url: SITE_URL }],
  creator: "Mirsub Khan",
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/** Colours the phone browser's own bars to match the page. */
export const viewport: Viewport = { themeColor: "#080808", colorScheme: "dark" };

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mirsub Khan",
  jobTitle: "Full Stack Developer & Software Engineer",
  url: SITE_URL,
  email: "mailto:mirsubkhan12@gmail.com",
  telephone: "+92-312-5303411",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
  },
  sameAs: [
    "https://github.com/Terminator-stack",
    "https://www.linkedin.com/in/mirsub-khan-6623563b1",
    "https://www.instagram.com/mirsubkhan12",
  ],
  knowsAbout: [
    "Full Stack Development",
    "Software Engineering",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "SaaS Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geist.variable} ${serif.variable} ${anton.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: TIER_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-white"
      >
        <div aria-hidden className="film-grain" />
        <ScrollProgress />
        <CustomCursor />
        <PageMotion>
          <SmoothScroll>{children}</SmoothScroll>
        </PageMotion>
      </body>
    </html>
  );
}
