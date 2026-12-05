import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories, featuredProjects, projects } from "@/src/data/projects";
import ArchDiagram from "@/src/components/ArchDiagram";

const EASE = [0.22, 1, 0.36, 1];

const CATEGORY_LABELS = categories.reduce((acc, c) => {
  acc[c.id] = c.label;
  return acc;
}, {});

const Tags = ({ tags }) => (
  <div className="featured__tags">
    {tags.map((t) => (
      <span className="tag" key={t}>
        {t}
      </span>
    ))}
  </div>
);

const ProjectLinks = ({ links }) => {
  if (!links) return null;
  return (
    <div className="project-card__links">
      {links.code && (
        <a
          className="link link--arrow"
          href={links.code}
          target="_blank"
          rel="noreferrer"
        >
          Code <span className="arrow">→</span>
        </a>
      )}
      {links.demo && (
        <a
          className="link link--arrow"
          href={links.demo}
          target="_blank"
          rel="noreferrer"
        >
          Demo <span className="arrow">→</span>
        </a>
      )}
    </div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="section"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            <span className="eyebrow__num">03</span>
            Projects
          </span>
          <h2 className="section-title" id="projects-title">
            Selected work
          </h2>
          <p className="section-lead">
            A few things I&apos;ve built, from interfaces to the infrastructure
            behind them.
          </p>
        </div>

        {/* Featured case studies */}
        <div aria-label="Featured case studies">
          {featuredProjects.map((project, i) => (
            <motion.article
              className="featured"
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }}
            >
              <div className="featured__content">
                <span className="project-card__category">
                  {CATEGORY_LABELS[project.category]}
                  {project.placeholder ? " · Placeholder" : ""}
                </span>
                <h3 className="featured__title">{project.title}</h3>
                <p className="featured__desc">
                  {project.longDesc || project.oneLiner}
                </p>
                <Tags tags={project.stack} />
                <p className="featured__outcome">{project.outcome}</p>
                <ProjectLinks links={project.links} />
              </div>
              <div className="featured__diagram">
                <ArchDiagram diagram={project.diagram} />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Filter bar */}
        <div
          className="filter-bar"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              className="filter-btn"
              type="button"
              aria-pressed={filter === cat.id}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Card grid */}
        <motion.div className="projects__grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, i) => (
              <motion.article
                className="project-card"
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(i, 5) * 0.04,
                  ease: EASE,
                }}
                whileHover={{ y: -2 }}
              >
                <span className="project-card__category">
                  {CATEGORY_LABELS[project.category]}
                  {project.placeholder ? " · Placeholder" : ""}
                </span>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.oneLiner}</p>
                <p className="project-card__role">{project.role}</p>
                <p className="project-card__outcome">{project.outcome}</p>
                <ProjectLinks links={project.links} />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
export default Projects;
