import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, experience } from "@/content/experience";
import { GraduationCap, MapPin } from "lucide-react";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="Experience & education"
            title="Where I've been"
            description="Roles, companies, and the degree behind the work."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative">
            <ol className="relative space-y-10 border-l border-border pl-8">
              {experience.map((item, i) => (
                <Reveal key={item.company} delay={i * 100}>
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[41px] top-1.5 size-2.5 rounded-full border-2 border-accent bg-background"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-lg font-semibold tracking-tight">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors duration-200 hover:text-accent"
                        >
                          {item.company}
                        </a>
                      </h3>
                      <p className="font-mono text-xs text-muted">
                        {item.location}
                      </p>
                    </div>

                    <ul className="mt-3 space-y-3">
                      {item.roles.map((role) => (
                        <li
                          key={role.title + role.period}
                          className="rounded-xl border border-border bg-surface px-5 py-4"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <p className="text-sm font-medium">{role.title}</p>
                            <p className="font-mono text-xs text-muted">
                              {role.period}
                            </p>
                          </div>
                          {role.note ? (
                            <p className="mt-1.5 text-xs text-muted">
                              {role.note}
                            </p>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={150}>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2.5">
                <GraduationCap
                  size={18}
                  aria-hidden="true"
                  className="text-accent"
                />
                <h3 className="font-mono text-xs tracking-widest text-muted uppercase">
                  Education
                </h3>
              </div>

              <p className="mt-5 text-lg font-semibold tracking-tight">
                <a
                  href={education.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-accent"
                >
                  {education.school}
                </a>
              </p>
              <p className="mt-1.5 text-sm text-muted">{education.degree}</p>
              <p className="mt-3 font-mono text-xs text-muted">
                {education.period}
              </p>

              <div className="mt-6 flex items-center gap-1.5 border-t border-border pt-5 text-xs text-muted">
                <MapPin size={13} aria-hidden="true" />
                Chandigarh, India
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
