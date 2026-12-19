import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/content/achievements";
import { Award, CodeXml } from "lucide-react";

const icons = [Award, CodeXml];

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="achievements-heading"
            eyebrow="Achievements"
            title="Milestones"
            description="Certifications and measurable outcomes worth highlighting."
          />
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2">
          {achievements.map((achievement, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={achievement.title} delay={i * 80}>
                <li className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-border-strong">
                  <span
                    aria-hidden="true"
                    className="flex size-10 items-center justify-center rounded-xl bg-accent-dim text-accent"
                  >
                    <Icon size={18} />
                  </span>
                  <h3 className="mt-5 text-base font-semibold leading-snug">
                    {achievement.url ? (
                      <a
                        href={achievement.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-200 hover:text-accent"
                      >
                        {achievement.title}
                      </a>
                    ) : (
                      achievement.title
                    )}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{achievement.issuer}</p>
                  <p className="mt-auto pt-4 font-mono text-xs text-muted">
                    {achievement.period}
                  </p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
