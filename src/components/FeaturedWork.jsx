import Link from "next/link";
import Reveal from "@/src/components/Reveal";
import ProjectCard from "@/src/components/ProjectCard";

const FeaturedWork = ({ projects }) => {
  return (
    <section
      id="work"
      className="band band--powder"
      aria-labelledby="work-title"
    >
      <div className="container">
        <div className="section-head">
          <div className="section-head__main">
            <p className="label section-head__eyebrow">
              <span className="hero__dot" aria-hidden="true" />
              <span>Selected work</span>
            </p>
            <h2 className="section-head__title" id="work-title">
              Work
            </h2>
          </div>
          <p className="section-head__meta muted">
            Interfaces, backends, and the infrastructure between them. Each one
            has a case study.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <div style={{ marginTop: "3rem" }}>
          <Link href="/projects" className="link-arrow">
            All projects <span className="arrow">-&gt;</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
