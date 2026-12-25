import { ArrowRightIcon, DownloadIcon, MailIcon } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/common/container";
import { FadeIn } from "@/components/common/fade-in";
import { FigureCaption } from "@/components/common/figure-caption";
import { LocalTime } from "@/components/common/local-time";
import { RateLimiterDemo } from "@/components/common/rate-limiter-demo";
import { ScrambleLabel } from "@/components/common/scramble-text";
import { SpecList, type SpecItem } from "@/components/common/spec-list";
import { TerminalPanel } from "@/components/common/terminal-panel";
import { TypedText } from "@/components/common/typed-text";
import { Button } from "@/components/ui/button";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

const HERO_PHRASES = [
  profile.role.toLowerCase(),
  "building backend systems",
  "shipping developer tools",
  "wiring ai agents with mcp",
];

function yearOf(date: string) {
  return date.match(/\d{4}/)?.[0] ?? date;
}

export function HeroSection() {
  const current = experience[0];
  const degree = education[0];
  const latest = featuredProjects[0];
  const [firstName, ...lastName] = profile.name.split(" ");

  const specs: SpecItem[] = [
    { label: "Role", value: current.role },
    { label: "Company", value: current.company },
    {
      label: "Based in",
      value: (
        <span className="flex flex-wrap items-baseline gap-x-2">
          {profile.location}
          <LocalTime className="font-mono text-xs text-muted-foreground" />
        </span>
      ),
    },
    { label: "Focus", value: profile.focus },
    {
      label: "Education",
      value: (
        <span className="block">
          B.Tech CSE, RGIPT, {yearOf(degree.endDate)}
          <span className="block text-sm text-muted-foreground">
            Qualified IIT JEE Advanced 2021
          </span>
        </span>
      ),
    },
    {
      label: "Latest",
      value: (
        <Link
          href={`/projects/${latest.slug}`}
          className="group inline-flex items-center gap-1.5"
        >
          <span className="link-underline">
            <ScrambleLabel text={latest.name} />
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {latest.period}
          </span>
          <ArrowRightIcon
            className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      ),
    },
  ];

  return (
    <section aria-labelledby="hero-heading" className="relative isolate">
      <div
        className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-[34rem] w-[min(64rem,100%)] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <Container className="pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="grid gap-12 sm:pt-6 lg:grid-cols-12 lg:gap-10">
          <FadeIn className="lg:col-span-7">
            <p className="font-mono text-sm text-accent">
              <span aria-hidden="true">&gt; </span>
              <TypedText phrases={HERO_PHRASES} />
              <span
                className="cursor-blink ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent"
                aria-hidden="true"
              />
            </p>
            <h1
              id="hero-heading"
              className="text-title mt-5 text-[3.5rem] sm:text-7xl lg:text-[5.75rem] lg:leading-[0.92]"
            >
              {firstName}
              <br />
              <span className="text-gradient">{lastName.join(" ")}</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg text-muted-foreground sm:text-xl sm:leading-relaxed">
              {profile.headline}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                render={<Link href={`mailto:${profile.email}`} />}
                nativeButton={false}
              >
                <MailIcon aria-hidden="true" />
                <ScrambleLabel text="Email me" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                render={<Link href={profile.resumeUrl} />}
                nativeButton={false}
              >
                <DownloadIcon aria-hidden="true" />
                <ScrambleLabel text="Resume" />
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.06} className="lg:col-span-5 lg:pt-2">
            <TerminalPanel title="profile.json">
              <SpecList items={specs} className="border-y-0" />
            </TerminalPanel>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} className="mt-16 sm:mt-20">
          <figure>
            <RateLimiterDemo />
            <FigureCaption number={1}>
              A token-bucket rate limiter running in your browser. RateLab runs
              five algorithms like this against Redis.{" "}
              <Link
                href="/projects/ratelab"
                className="text-foreground link-underline"
              >
                Read the case study
              </Link>
            </FigureCaption>
          </figure>
        </FadeIn>
      </Container>
    </section>
  );
}
