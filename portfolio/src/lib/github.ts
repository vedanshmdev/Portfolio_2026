import { socials } from "@/data/socials";

/** Refresh GitHub data at most once an hour (ISR). */
const REVALIDATE_SECONDS = 3600;

export const githubUsername =
  socials
    .find((social) => social.icon === "github")
    ?.href.replace(/\/$/, "")
    .split("/")
    .pop() ?? "";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type GithubRepo = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
};

export type GithubActivity = {
  totalLastYear: number;
  days: ContributionDay[];
  publicRepos: number;
  memberSince: string;
  recentRepos: GithubRepo[];
};

type RawRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

async function getJson<T>(url: string, headers: HeadersInit = {}): Promise<T> {
  const response = await fetch(url, {
    headers,
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!response.ok) {
    throw new Error(`${url} responded ${response.status}`);
  }
  return response.json() as Promise<T>;
}

/**
 * Contribution calendar (public, via github-contributions-api.jogruber.de),
 * profile counts and the most recently pushed repos (GitHub REST API; set
 * GITHUB_TOKEN to lift the anonymous rate limit). Returns null on failure so
 * the page still renders.
 */
export async function getGithubActivity(
  repoLimit = 4
): Promise<GithubActivity | null> {
  if (!githubUsername) return null;

  const apiHeaders: HeadersInit = {
    Accept: "application/vnd.github+json",
    ...(process.env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
      : {}),
  };

  try {
    const [calendar, user, repos] = await Promise.all([
      getJson<{ total: { lastYear: number }; contributions: ContributionDay[] }>(
        `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`
      ),
      getJson<{ public_repos: number; created_at: string }>(
        `https://api.github.com/users/${githubUsername}`,
        apiHeaders
      ),
      getJson<RawRepo[]>(
        `https://api.github.com/users/${githubUsername}/repos?sort=pushed&per_page=20`,
        apiHeaders
      ),
    ]);

    return {
      totalLastYear: calendar.total.lastYear,
      days: calendar.contributions,
      publicRepos: user.public_repos,
      memberSince: user.created_at.slice(0, 4),
      recentRepos: repos
        .filter((repo) => !repo.fork && repo.name !== githubUsername)
        .slice(0, repoLimit)
        .map((repo) => ({
          name: repo.name,
          url: repo.html_url,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          pushedAt: repo.pushed_at,
        })),
    };
  } catch (error) {
    console.error("GitHub activity unavailable:", error);
    return null;
  }
}
