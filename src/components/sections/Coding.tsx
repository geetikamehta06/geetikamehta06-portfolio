import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stat } from "@/components/ui/Stat";
import { codingStats } from "@/content/coding";
import { Braces, Layers, Target } from "lucide-react";

const pillars = [
  {
    icon: Braces,
    title: "DSA fundamentals",
    text: "Data structures and algorithms practiced regularly to build depth, speed, and confidence.",
  },
  {
    icon: Target,
    title: "Interview readiness",
    text: "Problem solving geared toward interview-style questions, the foundation of my Interview Prep platform.",
  },
  {
    icon: Layers,
    title: "Combined practice",
    text: "One consistent habit across LeetCode and GeeksforGeeks rather than chasing platform-specific badges.",
  },
];

export function Coding() {
  return (
    <section id="coding" aria-labelledby="coding-heading" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="coding-heading"
            eyebrow="Coding & DSA"
            title="Problem solving, consistently"
            description="A combined count across platforms — presented as one achievement, not split by site."
          />
        </Reveal>

        <Reveal>
          <div className="grid gap-10 rounded-2xl border border-border bg-surface p-8 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center">
            <div className="flex flex-col gap-1 border-border lg:border-r lg:pr-10">
              <Stat
                value={codingStats.count}
                label={codingStats.label}
                sublabel={`across ${codingStats.platforms}`}
              />
            </div>

            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {codingStats.detail}
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <pillar.icon
                  size={20}
                  aria-hidden="true"
                  className="text-accent"
                />
                <h3 className="mt-4 text-sm font-semibold">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
