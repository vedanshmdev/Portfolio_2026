import type { Metadata } from "next";

import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Experience",
  description: "My professional journey and work experience in software engineering.",
  alternates: {
    canonical: `${profile.siteUrl}/experience`,
  },
  openGraph: {
    title: `Experience — ${profile.name}`,
    description: "My professional journey and work experience in software engineering.",
    url: `${profile.siteUrl}/experience`,
    type: "website",
  },
};

export default function ExperiencePage() {
  return (
    <main id="main-content">
      <Container className="py-16 sm:py-20 lg:py-24">
        <FadeIn className="mx-auto max-w-prose space-y-4 text-center sm:text-left">
          <p className="text-sm font-medium text-accent">Career</p>
          <h1 className="text-4xl text-foreground sm:text-5xl">Experience</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            A timeline of my professional journey, the teams I&apos;ve worked with,
            and the systems I&apos;ve built.
          </p>
        </FadeIn>

        <div className="mt-14 space-y-8">
          {experience.map((exp, index) => (
            <FadeIn key={exp.id} delay={index * 0.08}>
              <div className="rounded-lg border border-border/60 bg-card/40 p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-base text-accent">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">
                      {exp.location}
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground sm:text-right">
                    {exp.startDate} — {exp.endDate}
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-accent">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mx-auto mt-20 max-w-prose space-y-2 text-center sm:text-left">
          <h2 className="text-3xl text-foreground sm:text-4xl">Education</h2>
        </FadeIn>

        <div className="mt-8 space-y-6">
          {education.map((item, index) => (
            <FadeIn key={item.id} delay={index * 0.08}>
              <div className="rounded-lg border border-border/60 bg-card/40 p-6 sm:p-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <h3 className="text-xl font-semibold text-foreground">
                      {item.institution}
                    </h3>
                    <p className="text-base text-accent">{item.degree}</p>
                  </div>
                  <div className="text-sm text-muted-foreground sm:text-right">
                    {item.startDate ? `${item.startDate} — ` : ""}
                    {item.endDate}
                  </div>
                </div>

                {item.highlights.length > 0 ? (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <span className="text-accent">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </main>
  );
}
