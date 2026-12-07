/**
 * Career milestones for the About scrollytelling section.
 *
 * Copy is derived from `site.about` so the story stays true to the existing
 * narrative — same voice, same facts, split into chapters.
 *
 * Keep each `body` to at most two short paragraphs: the sticky panel must stay
 * shorter than the viewport, or the end of a chapter clips while scrolling.
 */
export const aboutTimeline = [
  {
    id: "milestone-2018",
    year: "2018",
    kicker: "Chapter 01",
    title: "Templates, then outgrowing them",
    body: [
      "My first real work was building e-commerce sites — Shopify and WordPress at first, then from scratch once I outgrew the templates.",
      "That's where I learned the frontend is only the surface: what makes a product reliable is everything underneath it.",
    ],
    tags: ["Shopify", "WordPress", "Frontend"],
  },
  {
    id: "milestone-2020",
    year: "2020",
    kicker: "Chapter 02",
    title: "Learning to think in systems",
    body: [
      "I studied artificial intelligence at Multimedia University and graduated with first-class honours.",
      "It taught me how data flows, how models reason, and how small, well-made parts compose into something greater than their sum.",
    ],
    tags: ["Python", "Machine learning", "Systems thinking"],
  },
  {
    id: "milestone-2022",
    year: "2022",
    kicker: "Chapter 03",
    title: "Going deeper than the surface",
    body: [
      "The conviction that reliability lives underneath pulled me toward the backend.",
      "I started shaping APIs and data models with Django — the parts a visitor never sees but always feels.",
    ],
    tags: ["Django", "PostgreSQL", "REST"],
  },
  {
    id: "milestone-2023",
    year: "2023",
    kicker: "Chapter 04",
    title: "Certified for the cloud",
    body: [
      "Then the systems spread out: queues, containers, networking, and the infrastructure holding it all together.",
      "I became an AWS Certified Solutions Architect and started reaching for FastAPI where latency matters.",
    ],
    tags: ["AWS", "Docker", "FastAPI"],
  },
  {
    id: "milestone-present",
    year: "Present",
    kicker: "Chapter 05",
    title: "Boring in the best possible way",
    body: [
      "Today I build end-to-end systems — Django and FastAPI backends, React and Next frontends, and the AWS infrastructure that holds them together.",
      "Secure, scalable, and boring in the best possible way: the kind of software nobody has to think about.",
    ],
    tags: ["Django", "FastAPI", "React", "AWS"],
  },
];

export default aboutTimeline;
