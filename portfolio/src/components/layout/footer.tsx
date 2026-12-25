import Link from "next/link";

import { Container } from "@/components/common/container";
import { ScrambleLabel } from "@/components/common/scramble-text";
import { profile } from "@/data/profile";
import { buildDate, commitSha } from "@/lib/build-info";

const SOURCE_URL = "https://github.com/vedanshmdev/Portfolio_2026";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <Container className="flex flex-col gap-3 py-8 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {profile.name} · {profile.location}
        </p>
        <p className="flex flex-wrap gap-x-3 gap-y-1">
          <span>
            Rev. {buildDate}
            {commitSha ? ` · ${commitSha}` : ""}
          </span>
          <span aria-hidden="true">·</span>
          <span>Set in Space Grotesk, Inter and JetBrains Mono</span>
          <span aria-hidden="true">·</span>
          <Link
            href={SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground link-underline"
          >
            <ScrambleLabel text="Source" />
          </Link>
        </p>
      </Container>
    </footer>
  );
}
