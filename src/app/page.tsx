import type { Metadata } from "next";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hackathons } from "@/components/Hackathons";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MoreProjects } from "@/components/MoreProjects";
import { Motion } from "@/components/Motion";
import { OpenSource } from "@/components/OpenSource";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { profiles, siteUrl } from "@/components/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines who this site is about.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Usman Khan",
  alternateName: "Usman Khan",
  jobTitle: "AI Engineer",
  url: siteUrl,
  sameAs: profiles.map((p) => p.href),
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <MoreProjects />
        <Hackathons />
        <Services />
        <About />
        <Experience />
        <OpenSource />
        <Contact />
      </main>
      <Footer />
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </>
  );
}
