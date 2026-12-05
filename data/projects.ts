export interface Project {
  title: string;
  description: string;
  year: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
}

/**
 * Sample portfolio projects. Replace these entries with your own work
 * as you build new projects.
 */
export const PROJECTS: Project[] = [
  {
    title: "Personal Portfolio",
    description:
      "Responsive developer portfolio built with Next.js App Router, TypeScript, and Tailwind CSS.",
    year: "2026",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    repoUrl: "https://github.com/theofratos/personal-portfolio",
  },
  {
    title: "Task Flow Tracker",
    description:
      "Clean Kanban-style productivity app with keyboard shortcuts, local persistence, and priority filters.",
    year: "2026",
    tags: ["React", "TypeScript", "CSS Grid"],
    repoUrl: "https://github.com/theofratos",
  },
  {
    title: "Weather Snapshot CLI",
    description:
      "Lightweight command-line tool that formats 5-day forecasts and air quality summaries in the terminal.",
    year: "2025",
    tags: ["Node.js", "REST API", "CLI"],
    repoUrl: "https://github.com/theofratos",
  },
];
