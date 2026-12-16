import { ExperienceSpecs } from "@/components/cards/experience-specs";
import { TimelineRow } from "@/components/cards/timeline-row";
import { DocSection } from "@/components/common/doc-section";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { formatPeriod } from "@/lib/format";

const SNAPSHOT_BULLETS = 3;

export function ExperienceSnapshotSection() {
  const current = experience[0];

  return (
    <DocSection
      id="experience-snapshot-heading"
      number="02"
      title="Experience"
      href="/experience"
      linkLabel="Full experience"
    >
      <ol className="divide-y divide-border">
        <TimelineRow
          period={formatPeriod(current.startDate, current.endDate)}
          title={current.role}
          organisation={current.company}
          meta={current.location}
          points={current.description.slice(0, SNAPSHOT_BULLETS)}
          footer={<ExperienceSpecs item={current} />}
        />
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
    </DocSection>
  );
}
