import Link from "next/link";
import ProjectCover from "@/src/components/ProjectCover";

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="project-card"
      aria-label={`${project.title} — case study`}
    >
      <ProjectCover project={project} />

      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.oneLiner}</p>

        <div className="project-card__stack">
          {(project.stack || []).slice(0, 3).map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
