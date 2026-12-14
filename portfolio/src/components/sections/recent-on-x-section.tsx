import Link from "next/link";
import { Container } from "@/components/common/container";
import { SectionHeader } from "@/components/common/section-header";
import { ArrowUpRightIcon } from "lucide-react";

/**
 * Component that displays a link to X profile
 */
export function RecentOnXSection() {
  return (
    <section
      aria-labelledby="recent-on-x-heading"
      className="border-t border-border/60"
    >
      <Container className="py-20 sm:py-24">
        <SectionHeader
          title="Recent on X"
          description="Thoughts, things I'm learning, and things I'm building."
          href="https://x.com/vedanshmdev"
          linkLabel="View all posts"
        />

        {/* X Profile Link Card */}
        <Link
          href="https://x.com/vedanshmdev"
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-lg overflow-hidden border border-border/60 bg-card/40 hover:bg-card/60 transition-colors duration-200"
        >
          <div className="p-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold text-foreground" aria-label="X">
                𝕏
              </div>
              <div>
                <div className="text-lg font-semibold text-foreground">
                  @vedanshmdev
                </div>
                <div className="text-sm text-muted-foreground">
                  Follow along on X
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-accent transition-all duration-200 group-hover:gap-3">
              <span className="text-sm font-medium">View on X</span>
              <ArrowUpRightIcon className="size-5" aria-hidden="true" />
            </div>
          </div>
        </Link>
      </Container>
    </section>
  );
}
