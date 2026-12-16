import { SpecList, type SpecItem } from "@/components/common/spec-list";
import type { Experience } from "@/types";

export function ExperienceSpecs({ item }: { item: Experience }) {
  const items: SpecItem[] = [
    ...(item.keyFigure
      ? [{ label: "Key figure", value: item.keyFigure, mono: true }]
      : []),
    { label: "Stack", value: item.technologies.join(", "), mono: true },
  ];

  return <SpecList items={items} labelWidth="sm" />;
}
