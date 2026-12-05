import { useMemo, useState } from "react";
import Head from "next/head";

import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import ProjectCard from "@/src/components/ProjectCard";
import Reveal from "@/src/components/Reveal";
import { getAllCategories, getAllProjects } from "@/src/lib/projects";
import { site } from "@/src/data/site";

export default function ProjectsIndex({ projects, categories }) {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter, projects]
  );

  return (
    <>
      <Head>
        <title>{`Projects — ${site.name}`}</title>
        <meta
          name="description"
          content="Selected full-stack, cloud and system-design projects by Irfan Sanuri."
        />
      </Head>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <section className="band band--cream" style={{ paddingBottom: "2rem" }}>
          <div className="container">
            <p className="label muted" style={{ marginBottom: "1rem" }}>
              {projects.length} projects
            </p>
            <h1 className="display display--lg" style={{ marginBottom: "1rem" }}>
              Selected work
            </h1>
            <p className="hero__lead" style={{ marginBottom: 0 }}>
              Interfaces, backends, deployments and designs. Filter by
              discipline, or read a case study.
            </p>
          </div>
        </section>

        <section className="band band--cream" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="filters" role="group" aria-label="Filter by discipline">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className="filter"
                  type="button"
                  aria-pressed={filter === cat}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="projects__grid">
              {visible.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.04}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>

            {visible.length === 0 && (
              <p className="muted">Nothing in this category yet.</p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      projects: getAllProjects(),
      categories: getAllCategories(),
    },
  };
}
