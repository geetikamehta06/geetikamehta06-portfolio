import type { EducationItem, ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    company: "InfoVision Inc.",
    url: "https://www.linkedin.com/company/infovision",
    location: "Remote",
    roles: [
      { title: "GenAI Engineer", period: "Jun 2026 – Present" },
      { title: "Gen AI Engineer", period: "Apr 2026 – Jun 2026" },
    ],
  },
  {
    company: "DataTroops",
    url: "https://www.linkedin.com/company/datatroops",
    location: "Chandigarh, India",
    roles: [
      {
        title: "Software Engineer",
        period: "Sep 2025 – Apr 2026",
        note: "Started as SDE Intern",
      },
    ],
  },
];

export const education: EducationItem = {
  school: "Chitkara University",
  degree: "Bachelor of Technology, Computer Science",
  period: "2022 – 2026",
  url: "https://www.linkedin.com/school/chitkara-university",
};
