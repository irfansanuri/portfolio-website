const COVER_STYLE = {
  butter: { background: "var(--butter)" },
  powder: { background: "var(--powder)" },
  espresso: { background: "var(--espresso)", color: "var(--on-espresso)" },
};

/**
 * Project cover. When a real image is supplied it renders; otherwise a CSS
 * placeholder labelled with the project so it never looks broken.
 */
export default function ProjectCover({ project }) {
  const style = COVER_STYLE[project.cover] || COVER_STYLE.butter;

  if (project.image) {
    return (
      <div className="project-card__cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`${project.title} cover`}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="project-card__cover" style={style}>
      <span className="label" style={{ opacity: 0.55, textAlign: "center" }}>
        {project.title}
      </span>
    </div>
  );
}
