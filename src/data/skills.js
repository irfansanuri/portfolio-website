export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces that are fast, accessible, and built to last.",
    skills: [
      { name: "React", level: "core" },
      { name: "Next.js", level: "core" },
      { name: "TypeScript", level: "core" },
      { name: "Tailwind", level: "familiar" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs with clear boundaries and clean data models.",
    skills: [
      { name: "Python", level: "core" },
      { name: "Django", level: "core" },
      { name: "FastAPI", level: "familiar" },
      { name: "PostgreSQL", level: "familiar" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    blurb: "Infrastructure as code, containers, reliable deploys.",
    skills: [
      { name: "AWS", level: "core" },
      { name: "Docker", level: "familiar" },
      { name: "Terraform", level: "familiar" },
      { name: "CI / CD", level: "familiar" },
    ],
  },
  {
    id: "system-design",
    title: "System Design",
    blurb: "Designing for scale, availability, graceful failure.",
    skills: [
      { name: "API design", level: "core" },
      { name: "Data modelling", level: "familiar" },
      { name: "Caching", level: "familiar" },
      { name: "Queues", level: "familiar" },
    ],
  },
];

export const LEVEL_LABELS = { core: "core", familiar: "familiar" };
