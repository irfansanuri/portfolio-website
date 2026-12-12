import { skillGroups, LEVEL_LABELS } from "@/src/data/skills";
import Reveal from "@/src/components/Reveal";

const Skills = () => {
  return (
    <section
      id="skills"
      className="band band--cream"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <div className="section-head">
          <div className="section-head__main">
            <p className="label section-head__eyebrow">
              <span className="hero__dot" aria-hidden="true" />
              <span>What I work with</span>
            </p>
            <h2 className="section-head__title" id="skills-title">
              Skills
            </h2>
          </div>
          <p className="section-head__meta muted">
            Grouped by discipline. <strong>Core</strong> is daily work;
            familiar is shipped-with.
          </p>
        </div>

        <div className="skills__grid">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.06}>
              <div className="skill-card">
                <span className="skill-card__index">
                  {String(gi + 1).padStart(2, "0")}
                </span>
                <h3 className="skill-card__title">{group.title}</h3>
                <p className="skill-card__blurb">{group.blurb}</p>
                <ul className="skill-card__list">
                  {group.skills.map((skill) => (
                    <li className="skill-card__row" key={skill.name}>
                      <span>{skill.name}</span>
                      <span
                        className={`skill-card__level ${
                          skill.level === "core"
                            ? "skill-card__level--core"
                            : ""
                        }`}
                      >
                        {LEVEL_LABELS[skill.level]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
