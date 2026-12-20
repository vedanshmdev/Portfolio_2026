import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AboutSection } from "@/components/sections/about-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { ExperienceSnapshotSection } from "@/components/sections/experience-snapshot-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { GithubActivitySection } from "@/components/sections/github-activity-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LatestArticlesSection } from "@/components/sections/latest-articles-section";
import { features } from "@/data/features";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — Software Engineer`,
    template: `%s — ${profile.name}`,
  },
  description: profile.headline,
  metadataBase: new URL(profile.siteUrl),
  openGraph: {
    title: `${profile.name} — Software Engineer`,
    description: profile.headline,
    url: profile.siteUrl,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Software Engineer`,
    description: profile.headline,
  },
  alternates: {
    canonical: profile.siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

function HomeJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.headline,
    url: profile.siteUrl,
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <HomeJsonLd />
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <FeaturedProjectsSection />
        <ExperienceSnapshotSection />
        <GithubActivitySection number="03" />
        <AboutSection />
        {features.articles ? <LatestArticlesSection /> : null}
        <ContactCtaSection />
      </main>
      <Footer />
    </>
  );
}
