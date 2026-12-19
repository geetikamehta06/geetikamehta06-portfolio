import { GithubIcon } from "@/components/ui/icons";
import { PromptLab } from "@/components/sections/PromptLab";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { projects } from "@/content/projects";
import type { Project } from "@/types";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

function ProjectImages({ project }: { project: Project }) {
  if (project.images.length === 0) {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-border bg-background"
      >
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative text-center">
          <p className="font-mono text-5xl font-semibold text-accent/80">py</p>
          <p className="mt-2 font-mono text-xs tracking-widest text-muted uppercase">
            Jupyter analysis
          </p>
        </div>
      </div>
    );
  }

  const count = project.images.length;

  return (
    <div
      className={
        count === 1
          ? ""
          : count === 2
            ? "grid gap-3 sm:grid-cols-2"
            : "grid gap-3 sm:grid-cols-2"
      }
    >
      {project.images.map((image, i) => (
        <div
          key={image.src}
          className={
            count === 3 && i === 0
              ? "relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-background sm:col-span-2"
              : "relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-background"
          }
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={
              count === 3 && i === 0
                ? "(max-width: 1024px) 100vw, 720px"
                : "(max-width: 1024px) 50vw, 360px"
            }
            className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal>
      <article
        aria-labelledby={`${project.id}-title`}
        className="grid gap-8 rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-border-strong sm:p-8 lg:grid-cols-2 lg:items-start"
      >
        <div className={index % 2 === 1 ? "lg:order-last" : undefined}>
          <ProjectImages project={project} />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-widest text-muted">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </p>
              <h3
                id={`${project.id}-title`}
                className="mt-1.5 text-2xl font-semibold tracking-tight"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-muted">
                {project.repoName}
              </p>
            </div>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} — view repository on GitHub`}
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-200 hover:border-accent hover:text-accent"
            >
              <GithubIcon size={17} />
            </a>
          </div>

          <p className="text-sm leading-relaxed text-muted">
            {project.description}
          </p>

          <ul className="space-y-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1 shrink-0 rounded-full bg-accent"
                />
                {highlight}
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-1 flex flex-wrap items-center gap-4 pt-1">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity duration-200 hover:opacity-80"
            >
              View repository
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-200 hover:text-foreground"
              >
                Live demo
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        {project.id === "ai-prompt-optimizer" ? <PromptLab /> : null}
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-heading" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="work-heading"
            eyebrow="Featured work"
            title="Selected projects"
            description="Real repositories with real code — a prompt-engineering platform, a placement-prep system, and a data analysis project."
          />
        </Reveal>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
