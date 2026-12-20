import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import Link from "next/link";

import { ContributionGraph } from "@/components/cards/contribution-graph";
import { DocSection } from "@/components/common/doc-section";
import { SpecList, type SpecItem } from "@/components/common/spec-list";
import { TerminalPanel } from "@/components/common/terminal-panel";
import { formatDate } from "@/lib/format";
import { getGithubActivity, githubUsername } from "@/lib/github";

type GithubActivitySectionProps = {
  number: string;
};

export async function GithubActivitySection({ number }: GithubActivitySectionProps) {
  const activity = await getGithubActivity();
  const profileUrl = `https://github.com/${githubUsername}`;

  return (
    <DocSection
      id="github-activity-heading"
      number={number}
      title="Activity"
      intro="Live from GitHub: contributions over the past year and what I pushed most recently."
      href={profileUrl}
      linkLabel={`@${githubUsername}`}
    >
      {activity ? (
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <TerminalPanel title="contributions.log">
              <div className="py-2">
                <ContributionGraph days={activity.days} total={activity.totalLastYear} />
              </div>
            </TerminalPanel>
            <SpecList
              className="mt-6"
              labelWidth="sm"
              items={
                [
                  {
                    label: "Last year",
                    value: (
                      <>
                        <span className="text-accent">{activity.totalLastYear}</span>{" "}
                        contributions
                      </>
                    ),
                    mono: true,
                  },
                  {
                    label: "Public",
                    value: (
                      <>
                        <span className="text-accent">{activity.publicRepos}</span>{" "}
                        repositories
                      </>
                    ),
                    mono: true,
                  },
                  { label: "Since", value: activity.memberSince, mono: true },
                ] satisfies SpecItem[]
              }
            />
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-[0.6875rem] tracking-wider text-muted-foreground uppercase">
              Recently pushed
            </p>
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {activity.recentRepos.map((repo) => (
                <li key={repo.name}>
                  <Link
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-1 py-3.5"
                  >
                    <span className="flex items-center gap-1.5 font-mono text-sm text-foreground transition-colors group-hover:text-accent">
                      {repo.name}
                      <ArrowUpRightIcon className="size-3.5 opacity-60" aria-hidden="true" />
                    </span>
                    {repo.description ? (
                      <span className="line-clamp-1 text-sm text-muted-foreground">
                        {repo.description}
                      </span>
                    ) : null}
                    <span className="flex flex-wrap items-center gap-x-3 font-mono text-xs text-muted-foreground">
                      {repo.language ? (
                        <span className="flex items-center gap-1.5">
                          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                          {repo.language}
                        </span>
                      ) : null}
                      {repo.stars > 0 ? (
                        <span className="flex items-center gap-1">
                          <StarIcon className="size-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      ) : null}
                      <span>pushed {formatDate(repo.pushedAt)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="text-muted-foreground">
          GitHub activity is unavailable right now.{" "}
          <Link href={profileUrl} className="text-accent link-underline">
            See it on GitHub
          </Link>
          .
        </p>
      )}
    </DocSection>
  );
}
