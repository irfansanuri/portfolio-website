export const site = {
  name: "Irfan Sanuri",
  shortName: "Irfan",
  role: "Full-Stack Developer",
  availability: "Available for freelance & full-time",
  email: "hello@irfansanuri.com", // TODO: replace with real email
  location: "Kuala Lumpur, Malaysia",
  cvPath: "/cv.pdf", // TODO: drop CV into public/

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/irfansanuri/" },
    { label: "GitHub", href: "https://github.com/irfansanuri" },
  ],

  // Cross-page nav. Hashes resolve on the landing page.
  nav: [
    { label: "Work", href: "/projects" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ],

  hero: {
    eyebrow: "Full-Stack Developer",
    titleTop: "Irfan",
    titleBottom: "Sanuri",
    lead: "I build end-to-end systems — Django & FastAPI backends, React & Next frontends, and the AWS infrastructure that holds them together.",
    portrait: {
      src: "/portrait-1000.jpg",
      srcSet: "/portrait-640.jpg 640w, /portrait-1000.jpg 1000w",
      sizes: "(max-width: 900px) 80vw, 360px",
      alt: "Portrait of Irfan Sanuri",
      tag: { top: "irfan@systems", bottom: "aws saa · b.sc ai" },
    },
  },

  marquee: [
    "Django",
    "FastAPI",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "AWS",
    "Docker",
    "Terraform",
    "Redis",
  ],

  about: [
    "I studied artificial intelligence at Multimedia University and graduated with first-class honours. It taught me to think in systems — how data flows, how models reason, and how small, well-made parts compose into something greater than their sum.",
    "My first real work in 2018 was building e-commerce sites, first with Shopify and WordPress, then from scratch once I outgrew the templates. That's where I learned the frontend is only the surface: what makes a product reliable is everything underneath it.",
    "That conviction pulled me toward the backend and, eventually, the cloud. I'm now an AWS Certified Solutions Architect, building with Django and FastAPI, designing systems that are secure, scalable, and boring in the best possible way.",
  ],

  facts: [
    { value: "First Class", label: "B.Sc. Artificial Intelligence" },
    { value: "AWS SAA", label: "Solutions Architect" },
    { value: "2018", label: "Shipping since" },
    { value: "Full Stack", label: "Front to infra" },
  ],

  stats: [
    { value: "6+", label: "Years building" },
    { value: "12", label: "Systems shipped" },
    { value: "AWS", label: "Certified architect" },
    { value: "1st", label: "Class AI degree" },
  ],

  education: [
    {
      badge: "B.Sc.",
      title: "Artificial Intelligence",
      meta: "Multimedia University · First Class Honours",
    },
    {
      badge: "AWS",
      title: "Solutions Architect — Associate",
      meta: "Amazon Web Services · Certified",
    },
  ],

  clientWork: [
    {
      desc: "E-commerce brand — storefront, payments, inventory backend",
      stack: "django · postgres · aws ecs",
    },
    {
      desc: "Automotive marketplace — listings platform and admin tooling",
      stack: "react · node · rest",
    },
    {
      desc: "Energy startup — monitoring dashboard and reporting pipeline",
      stack: "fastapi · react · lambda",
    },
    {
      desc: "Interior studio — brochure site and booking flow",
      stack: "next · vercel",
    },
  ],
};
