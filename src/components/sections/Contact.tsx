import { LinkButton } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/content/profile";
import { Mail } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-6 py-14 text-center sm:px-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-40"
              style={{
                background:
                  "radial-gradient(ellipse 50% 100% at 50% 0%, rgba(52,211,153,0.10), transparent 70%)",
              }}
            />

            <div className="relative">
              <SectionHeading
                id="contact-heading"
                eyebrow="Contact"
                title="Let's connect"
                description="The fastest ways to reach me are LinkedIn and GitHub — I'm always open to interesting conversations about GenAI, full-stack work, and collaboration."
                className="mx-auto mb-8"
              />

              <div className="flex flex-wrap items-center justify-center gap-3">
                <LinkButton
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <LinkedinIcon size={16} />
                  LinkedIn
                </LinkButton>
                <LinkButton
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <GithubIcon size={16} />
                  GitHub
                </LinkButton>
              </div>

              <p className="mt-8 flex items-center justify-center gap-2 font-mono text-xs text-muted">
                <Mail size={13} aria-hidden="true" />
                {profile.location}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
