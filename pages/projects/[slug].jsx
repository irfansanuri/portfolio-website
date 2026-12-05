import Head from "next/head";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";

import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import ArchDiagram from "@/src/components/ArchDiagram";
import Reveal from "@/src/components/Reveal";
import { getProjectBySlug, getProjectSlugs } from "@/src/lib/projects";
import { site } from "@/src/data/site";

export default function ProjectPage({ source, meta }) {
  const hasDiagram =
    meta.diagram && meta.diagram.nodes && meta.diagram.nodes.length > 0;

  return (
    <>
      <Head>
        <title>{`${meta.title} — ${site.name}`}</title>
        <meta name="description" content={meta.oneLiner} />
        <meta property="og:title" content={`${meta.title} — ${site.name}`} />
        <meta property="og:description" content={meta.oneLiner} />
        <meta property="og:type" content="article" />
      </Head>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="band band--cream">
        <article className="container case">
          <Link href="/projects" className="link-arrow case__back">
            <span className="arrow">&lt;-</span> All projects
          </Link>

          <Reveal>
            <h1 className="case__title">{meta.title}</h1>
            <p className="case__one-liner">{meta.oneLiner}</p>

            <div className="case__meta">
              <div className="case__meta-item">
                <span className="case__meta-key">Role</span>
                <span className="case__meta-val">{meta.role}</span>
              </div>
              <div className="case__meta-item">
                <span className="case__meta-key">Category</span>
                <span className="case__meta-val">{meta.category}</span>
              </div>
              <div className="case__meta-item">
                <span className="case__meta-key">Year</span>
                <span className="case__meta-val">{meta.year}</span>
              </div>
              <div className="case__meta-item">
                <span className="case__meta-key">Stack</span>
                <span className="case__meta-val">
                  {(meta.stack || []).join(" · ")}
                </span>
              </div>
              {(meta.links?.code || meta.links?.demo) && (
                <div className="case__meta-item">
                  <span className="case__meta-key">Links</span>
                  <span className="case__meta-val">
                    {meta.links.code && (
                      <a
                        className="link-arrow"
                        href={meta.links.code}
                        target="_blank"
                        rel="noreferrer"
                        style={{ marginRight: "1rem" }}
                      >
                        Code <span className="arrow">-&gt;</span>
                      </a>
                    )}
                    {meta.links.demo && (
                      <a
                        className="link-arrow"
                        href={meta.links.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Demo <span className="arrow">-&gt;</span>
                      </a>
                    )}
                  </span>
                </div>
              )}
            </div>
          </Reveal>

          <div className="case__body">
            <aside className="case__aside">
              {hasDiagram ? (
                <div className="case__diagram">
                  <p className="label" style={{ marginBottom: "1rem", opacity: 0.6 }}>
                    Architecture
                  </p>
                  <ArchDiagram diagram={meta.diagram} />
                </div>
              ) : (
                <p className="label muted">No diagram</p>
              )}
            </aside>

            <div className="mdx">
              <MDXRemote {...source} />
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  const slugs = getProjectSlugs();
  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return { notFound: true };

  const source = await serialize(project.content);

  return {
    props: {
      source,
      meta: { slug: params.slug, ...project.frontmatter },
    },
  };
}
