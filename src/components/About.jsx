import { site } from "@/src/data/site";
import Reveal from "@/src/components/Reveal";

const About = () => {
  return (
    <section
      id="about"
      className="band band--espresso band--arc-prev"
      aria-labelledby="about-title"
    >
      <span className="watermark" aria-hidden="true">
        {"{"}
      </span>

      <div className="container">
        <div className="section-head">
          <h2 className="section-head__title" id="about-title">
            About
          </h2>
          <p className="section-head__meta muted">
            AI degree, years of product work, now architecting full systems on
            AWS.
          </p>
        </div>

        <div className="about__grid">
          <Reveal>
            <div className="about__prose">
              {site.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="about__facts">
              {site.facts.map((f) => (
                <div className="about__fact" key={f.label}>
                  <div className="about__fact-value">{f.value}</div>
                  <div className="about__fact-label">{f.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
