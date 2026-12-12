/**
 * The stack, drawn as six layers:
 * interface → styling → application → language → data → infrastructure.
 *
 * Every item carries at least one `icon` (a logo under public/assets/skills).
 * `icons` is used when one row maps to more than one tool — Queues covers both
 * Kafka and RabbitMQ — so the tile shows every logo it stands for.
 * `evidence` is the one-liner shown in the proof line on hover/focus/tap.
 *
 * There is deliberately no core/familiar split: every tile is a full-colour
 * logo, because tiering by proficiency made the section read like a spec sheet.
 */
export const skillLayers = [
  {
    id: "interface",
    label: "interface",
    items: [
      { name: "React", icon: "/assets/skills/react.png", evidence: "Coffee Connoisseur — café finder UI" },
      { name: "Vue", icon: "/assets/skills/vue.svg", evidence: "Vue 3 single-file components" },
      { name: "Next.js", icon: "/assets/skills/nextjs.png", evidence: "This portfolio + case studies" },
      { name: "Nuxt", icon: "/assets/skills/nuxt.svg", evidence: "Nuxt apps with server routes" },
      { name: "Quasar", icon: "/assets/skills/quasar.svg", evidence: "Quasar cross-platform builds" },
    ],
  },
  {
    id: "styling",
    label: "styling",
    items: [
      { name: "Tailwind", icon: "/assets/skills/tailwind.png", evidence: "Utility-first styling" },
      { name: "SCSS", icon: "/assets/skills/sass.svg", evidence: "Nested stylesheets, mixins, tokens" },
      { name: "Bootstrap", icon: "/assets/skills/bootstrap.png", evidence: "Bootstrap grids across early builds" },
      { name: "MUI", icon: "/assets/skills/mui.svg", evidence: "Material UI component systems" },
      { name: "Ant Design", icon: "/assets/skills/antdesign.svg", evidence: "Ant Design admin interfaces" },
    ],
  },
  {
    id: "application",
    label: "application",
    items: [
      { name: "Django", icon: "/assets/skills/django.svg", evidence: "Journal Management System · Django on AWS" },
      { name: "FastAPI", icon: "/assets/skills/fastapi.svg", evidence: "Monitoring dashboards" },
      { name: "ExpressJS", icon: "/assets/skills/express.svg", evidence: "Journal Management System API" },
      { name: "NodeJS", icon: "/assets/skills/node.png", evidence: "Node services and build tooling" },
      { name: "API design", icon: "/assets/skills/swagger.svg", evidence: "REST APIs across every build" },
    ],
  },
  {
    id: "language",
    label: "language",
    items: [
      { name: "Python", icon: "/assets/skills/python.svg", evidence: "Backends, data pipelines, AI at MMU" },
      { name: "JavaScript", icon: "/assets/skills/javascript.png", evidence: "Frontends and Node services" },
      { name: "TypeScript", icon: "/assets/skills/typescript.png", evidence: "Coffee Connoisseur" },
    ],
  },
  {
    id: "data",
    label: "data",
    items: [
      { name: "PL/SQL", icon: "/assets/skills/oracle.svg", evidence: "Master Data Developer at Infineon" },
      { name: "SQL", icon: "/assets/skills/mysql.svg", evidence: "Relational queries across every system" },
      { name: "NoSQL", icon: "/assets/skills/mongodb.svg", evidence: "Document stores" },
      { name: "Data modelling", icon: "/assets/skills/dbt.svg", evidence: "Schemas that scale" },
      { name: "Caching", icon: "/assets/skills/redis.svg", evidence: "Redis-backed reads" },
      {
        name: "Queues",
        icons: ["/assets/skills/rabbitmq.svg", "/assets/skills/kafka.svg"],
        evidence: "Kafka and RabbitMQ event pipelines",
      },
    ],
  },
  {
    id: "infrastructure",
    label: "infrastructure",
    items: [
      { name: "AWS", icon: "/assets/skills/aws.png", evidence: "Certified SAA · ECS, RDS, CloudFront" },
      { name: "Docker", icon: "/assets/skills/docker.svg", evidence: "Containerised deploys" },
      { name: "Terraform", icon: "/assets/skills/terraform.svg", evidence: "Infrastructure as code" },
      { name: "CI / CD", icon: "/assets/skills/githubactions.svg", evidence: "Automated release pipelines" },
    ],
  },
];
