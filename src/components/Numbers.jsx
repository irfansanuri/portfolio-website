import { site } from "@/src/data/site";
import Reveal from "@/src/components/Reveal";

const Numbers = () => {
  return (
    <section className="band band--butter band--slant" aria-label="At a glance">
      <div className="container">
        <div className="stats">
          {site.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.05}>
              <div>
                <div className="stat__value">{stat.value}</div>
                <div className="stat__label">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Numbers;
