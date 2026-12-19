import { AboutCard } from "@/components/sections/AboutCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/content/profile";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow="About"
            title="AI engineering with a product mindset"
            description="Who I am, where I've worked, and what I focus on."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="space-y-5">
            {profile.about.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={120}>
            <AboutCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
