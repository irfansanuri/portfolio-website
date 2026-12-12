import { useState } from "react";
import { skillLayers } from "@/src/data/skills";
import Reveal from "@/src/components/Reveal";

const Skills = () => {
  const [proof, setProof] = useState(null);

  const showProof = (item) => () => setProof(`${item.name} — ${item.evidence}`);
  const clearProof = () => setProof(null);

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
            The stack, layer by layer — from the interface people touch to the
            infrastructure it runs on.
          </p>
        </div>

        <div className="stack">
          <div className="stack__body">
            <div className="stack__spine" aria-hidden="true">
              <span className="stack__pulse" />
            </div>

            {skillLayers.map((layer, li) => (
              <Reveal key={layer.id} delay={li * 0.12} className="stack__layer">
                <span className="stack__label">{layer.label}</span>
                <ul className="stack__tiles">
                  {layer.items.map((item) => (
                    <li
                      key={item.name}
                      className="stack-tile"
                      tabIndex={0}
                      onMouseEnter={showProof(item)}
                      onMouseLeave={clearProof}
                      onFocus={showProof(item)}
                      onBlur={clearProof}
                      onClick={showProof(item)}
                    >
                      <span className="stack-tile__mark" aria-hidden="true">
                        {(item.icons || [item.icon]).map((src) => (
                          <img
                            key={src}
                            src={src}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                        ))}
                      </span>
                      <span className="stack-tile__name">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <p className="stack__proof" aria-live="polite">
            {proof || "Hover or tap a skill to see where it shipped."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
