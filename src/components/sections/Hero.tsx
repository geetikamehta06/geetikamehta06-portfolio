import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import { ArrowDown, MapPin } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% -10%, rgba(52,211,153,0.10), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)",
        }}
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs text-muted">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent"
                />
                {profile.headline}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                {profile.name}
                <span className="text-accent">.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-5 font-mono text-sm text-muted sm:text-base">
                <span aria-hidden="true" className="text-accent">
                  &gt;
                </span>{" "}
                {profile.promptLine}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-4 max-w-xl text-xl leading-relaxed text-muted sm:text-2xl">
                <span className="text-foreground">{profile.role}</span> —{" "}
                {profile.tagline.toLowerCase()}.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <p className="mt-4 flex items-center gap-1.5 text-sm text-muted">
                <MapPin size={14} aria-hidden="true" />
                {profile.location}
              </p>
            </Reveal>

            <Reveal delay={360}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <LinkButton href="#work" variant="primary">
                  View my work
                  <ArrowDown size={15} aria-hidden="true" />
                </LinkButton>
                <LinkButton href="#contact" variant="secondary">
                  Get in touch
                </LinkButton>
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={200}
            className="order-first justify-self-center lg:order-last lg:justify-self-end"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-accent/10 blur-2xl"
              />
              <div className="relative size-48 overflow-hidden rounded-full border border-border-strong bg-surface sm:size-56 lg:size-64">
                <Image
                  src={profile.avatar}
                  alt={`${profile.name} — profile photo`}
                  fill
                  priority
                  sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 256px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
