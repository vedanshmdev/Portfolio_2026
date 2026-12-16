import type { Metadata } from "next";

import { ExperienceSpecs } from "@/components/cards/experience-specs";
import { TimelineRow } from "@/components/cards/timeline-row";
import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { PageHeader } from "@/components/common/page-header";
import { SectionHeader } from "@/components/common/section-header";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { formatPeriod } from "@/lib/format";

const description =
  "My professional journey and work experience in software engineering.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  alternates: {
    canonical: `${profile.siteUrl}/experience`,
  },
  openGraph: {
    title: `Experience — ${profile.name}`,
    description,
    url: `${profile.siteUrl}/experience`,
    type: "website",
  },
};

export default function ExperiencePage() {
  return (
    <main id="main-content">
      <Container className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <PageHeader
          title="Experience"
          description="Where I've worked, what I owned, and where I studied."
          meta={`${experience.length} ${experience.length === 1 ? "role" : "roles"} · ${education.length} schools`}
        />

        <section aria-labelledby="work-heading" className="mt-14 sm:mt-20">
          <SectionHeader id="work-heading" number="01" title="Work" />
          <FadeIn className="mt-10">
            <ol className="divide-y divide-border">
              {experience.map((item) => (
                <TimelineRow
                  key={item.id}
                  period={formatPeriod(item.startDate, item.endDate)}
                  title={item.role}
                  organisation={item.company}
                  meta={item.location}
                  points={item.description}
                  footer={<ExperienceSpecs item={item} />}
                />
              ))}
            </ol>
          </FadeIn>
        </section>

        <section aria-labelledby="education-heading" className="mt-20 sm:mt-28">
          <SectionHeader id="education-heading" number="02" title="Education" />
          <FadeIn className="mt-10">
            <ol className="divide-y divide-border">
              {education.map((item) => (
                <TimelineRow
                  key={item.id}
                  period={formatPeriod(item.startDate, item.endDate)}
                  title={item.degree}
                  organisation={item.institution}
                  points={item.highlights}
                />
              ))}
            </ol>
          </FadeIn>
        </section>
      </Container>
    </main>
  );
}
