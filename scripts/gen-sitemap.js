const fs = require("fs");
const dir = "content/projects";
const slugs = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => f.replace(/\.mdx$/, ""));

const base = "https://irfansanuri.com";
const urls = ["/", "/projects", ...slugs.map((s) => "/projects/" + s)];

const body = urls
  .map((u) => `  <url><loc>${base}${u}</loc></url>`)
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

fs.writeFileSync("public/sitemap.xml", xml);
console.log(xml);
