"use client";

import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { useState } from "react";

function yamlString(value: string): string {
  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function buildYaml(): string {
  const lines: string[] = [];
  lines.push(`name: ${yamlString(profile.name)}`);
  lines.push(`role: ${yamlString(profile.role)}`);
  lines.push(`headline: ${yamlString(profile.headline)}`);
  lines.push(`location: ${yamlString(profile.location)}`);
  lines.push(`about:`);
  lines.push(`  paragraphs:`);
  profile.about.paragraphs.forEach((p) => {
    lines.push(`    - ${yamlString(p)}`);
  });
  lines.push(`  facts:`);
  profile.about.facts.forEach((fact) => {
    lines.push(`    - label: ${yamlString(fact.label)}`);
    lines.push(`      value: ${yamlString(fact.value)}`);
  });
  return lines.join("\n");
}

const yamlBlock = buildYaml();

export function AboutCard() {
  const [mode, setMode] = useState<"human" | "yaml">("human");

  return (
    <div>
      <div
        role="group"
        aria-label="About format"
        className="mb-3 flex justify-end"
      >
        <div className="inline-flex rounded-full border border-border bg-surface p-0.5">
          {(["human", "yaml"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={mode === option}
              onClick={() => setMode(option)}
              className={cn(
                "rounded-full px-3.5 py-1 font-mono text-[11px] tracking-wide uppercase transition-colors duration-200",
                mode === option
                  ? "bg-accent-dim text-accent"
                  : "text-muted hover:text-foreground",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {mode === "human" ? (
        <dl className="divide-y divide-border rounded-2xl border border-border bg-surface">
          {profile.about.facts.map((fact) => (
            <div key={fact.label} className="px-6 py-4">
              <dt className="font-mono text-xs tracking-wider text-muted uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-foreground">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="flex items-center gap-2 border-b border-border px-5 py-3">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
              profile.yaml
            </p>
          </div>
          <pre className="overflow-x-auto px-5 py-4 font-mono text-[11px] leading-relaxed text-muted">
            <code>{yamlBlock}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
