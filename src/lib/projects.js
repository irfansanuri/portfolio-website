import fs from "fs";
import path from "path";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "content", "projects");

function readSlugs() {
  if (!fs.existsSync(DIR)) {
    // Loud on purpose: a missing content dir would otherwise deploy a site with
    // no project pages at all. Failing the build is better than shipping empty.
    throw new Error(
      `[projects] Content directory not found: ${DIR}\n` +
        `Check that content/projects/*.mdx is committed to the repository.`,
    );
  }

  const slugs = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));

  if (slugs.length === 0) {
    throw new Error(`[projects] No .mdx files found in ${DIR}`);
  }

  return slugs;
}

export function getProjectSlugs() {
  return readSlugs();
}

/** Lightweight metadata for listings — no MDX compile. */
export function getAllProjects() {
  return readSlugs()
    .map((slug) => {
      const raw = fs.readFileSync(path.join(DIR, `${slug}.mdx`), "utf8");
      const { data } = matter(raw);
      return { slug, ...data };
    })
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getFeaturedProjects() {
  return getAllProjects().filter((p) => p.featured);
}

/** Strips non-serialisable/undefined values so Next can pass props safely. */
function clean(value) {
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, clean(v)]),
    );
  }
  return value === undefined ? "" : value;
}

export function getProjectBySlug(slug) {
  const file = path.join(DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { slug, frontmatter: clean(data), content };
}

export function getAllCategories() {
  const set = new Set(
    getAllProjects()
      .map((p) => p.category)
      .filter(Boolean),
  );
  return ["All", ...Array.from(set)];
}
