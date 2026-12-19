import { achievements } from "@/content/achievements";
import { codingStats } from "@/content/coding";
import { education, experience } from "@/content/experience";
import { links } from "@/content/links";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";

export function toMarkdown(): string {
  const lines: string[] = [];

  lines.push(`# ${profile.name}`);
  lines.push("");
  lines.push(`> ${profile.headline}`);
  lines.push("");
  lines.push(
    `${profile.role} · ${profile.tagline} · ${profile.location}`,
  );
  lines.push("");

  lines.push("## About");
  lines.push("");
  profile.about.paragraphs.forEach((p) => {
    lines.push(p);
    lines.push("");
  });
  lines.push("Quick facts:");
  lines.push("");
  profile.about.facts.forEach((fact) => {
    lines.push(`- **${fact.label}:** ${fact.value}`);
  });
  lines.push("");

  lines.push("## Skills");
  lines.push("");
  skillGroups.forEach((group) => {
    lines.push(`- **${group.title}:** ${group.items.join(", ")}`);
  });
  lines.push("");

  lines.push("## Experience");
  lines.push("");
  experience.forEach((item) => {
    lines.push(`### ${item.company} — ${item.location}`);
    item.roles.forEach((role) => {
      lines.push(`- **${role.title}** (${role.period})${role.note ? ` — ${role.note}` : ""}`);
    });
    lines.push(`- Company: ${item.url}`);
    lines.push("");
  });

  lines.push("## Education");
  lines.push("");
  lines.push(
    `- **${education.degree}**, ${education.school} (${education.period}) — ${education.url}`,
  );
  lines.push("");

  lines.push("## Projects");
  lines.push("");
  projects.forEach((project) => {
    lines.push(`### ${project.title} (${project.repoName})`);
    lines.push("");
    lines.push(project.description);
    lines.push("");
    project.highlights.forEach((h) => lines.push(`- ${h}`));
    lines.push("");
    lines.push(`- Tech: ${project.tech.join(", ")}`);
    lines.push(`- Repository: ${project.repo}`);
    if (project.live) lines.push(`- Live demo: ${project.live}`);
    lines.push("");
  });

  lines.push("## Coding & DSA");
  lines.push("");
  lines.push(
    `**${codingStats.count}** ${codingStats.label} — combined across ${codingStats.platforms}.`,
  );
  lines.push("");
  lines.push(codingStats.detail);
  lines.push("");

  lines.push("## Achievements");
  lines.push("");
  achievements.forEach((a) => {
    lines.push(
      `- **${a.title}** — ${a.issuer} (${a.period})${a.url ? ` — ${a.url}` : ""}`,
    );
  });
  lines.push("");

  lines.push("## Contact");
  lines.push("");
  lines.push(`- LinkedIn: ${profile.linkedin}`);
  lines.push(`- GitHub: ${profile.github}`);
  lines.push(`- Website: ${links.site}`);
  lines.push("");

  return lines.join("\n");
}
