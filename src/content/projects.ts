import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "ai-prompt-optimizer",
    title: "Enterprise Prompt",
    repoName: "AI-prompt-optimizer",
    description:
      "A prompt enhancement and analysis platform built with FastAPI that refines, evaluates, and history-tracks prompts using configurable prompt-engineering frameworks.",
    highlights: [
      "Analysis → evaluation → refinement pipeline with SQLite history",
      "Framework-driven templates from YAML config with Jinja2",
      "Multi-provider AI integrations behind a provider factory",
      "Real-time progress streaming over Server-Sent Events",
      "Prompt sanitizer and rate limiting built in",
    ],
    tech: ["Python", "FastAPI", "SQLite", "SSE", "Jinja2"],
    images: [
      {
        src: "/images/ai-prompt-optimizer-1.webp",
        alt: "Enterprise Prompt app — prompt enhancement workflow",
      },
      {
        src: "/images/ai-prompt-optimizer-2.webp",
        alt: "Enterprise Prompt app — analysis and evaluation view",
      },
    ],
    repo: "https://github.com/geetikamehta06/AI-prompt-optimizer",
  },
  {
    id: "interview-prep",
    title: "Interview Prep",
    repoName: "Interview-prep2",
    description:
      "A placement-preparation platform for B.Tech students that combines subject-wise study materials, mock-interview scheduling, coding practice, and community posting in one system.",
    highlights: [
      "Subject-wise materials across the B.Tech syllabus (DSA, OS, DBMS, CN)",
      "Mock-interview scheduler for planning realistic practice",
      "Coding practice module inspired by GeeksforGeeks",
      "Community posting for peer knowledge sharing",
      "JWT auth with an Express + MongoDB backend",
    ],
    tech: ["React", "Chakra UI", "Express", "MongoDB", "JWT"],
    images: [
      {
        src: "/images/interview-prep-1.webp",
        alt: "Interview Prep platform — dashboard view",
      },
      {
        src: "/images/interview-prep-2.webp",
        alt: "Interview Prep platform — study materials",
      },
      {
        src: "/images/interview-prep-3.webp",
        alt: "Interview Prep platform — coding practice",
      },
    ],
    repo: "https://github.com/geetikamehta06/Interview-prep2",
  },
  {
    id: "diabetic-analysis",
    title: "Diabetic Analysis",
    repoName: "Diabetic-Analysis",
    description:
      "Exploratory analysis of the Pima Indians Diabetes Dataset (Kaggle) — exploring the relationship between medical factors and the likelihood of diabetes through data analysis and visualization.",
    highlights: [
      "End-to-end EDA on the Pima Indians Diabetes Dataset",
      "Feature relationships explored with visualizations",
      "Prediction modeling in a Jupyter notebook",
      "Reproducible analysis with the dataset committed to the repo",
    ],
    tech: ["Python", "Jupyter", "Data Analysis"],
    images: [],
    repo: "https://github.com/geetikamehta06/Diabetic-Analysis",
  },
];
