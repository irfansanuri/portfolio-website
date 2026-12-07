import { site } from "@/src/data/site";
import PortraitCard from "@/src/components/PortraitCard";
import Reveal from "@/src/components/Reveal";

const Hero = () => {
  const { portrait } = site.hero;

  return (
    <header className="band band--cream hero" id="top">
      <div className="container hero__grid">
        <Reveal>
          <p className="label hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            <span>{site.hero.eyebrow}</span>
            <span>
              <span aria-hidden="true">·</span> {site.availability}
            </span>
          </p>

          <h1 className="hero__title">
            <span>{site.hero.titleTop}</span>
            <span>{site.hero.titleBottom}</span>
          </h1>

          <p className="hero__lead">{site.hero.lead}</p>

          <div className="hero__ctas">
            <a className="btn btn--solid" href="#work">
              Featured work
            </a>
            <a className="btn btn--outline" href={site.cvPath} download>
              Download CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <PortraitCard
            src={portrait.src}
            srcSet={portrait.srcSet}
            sizes={portrait.sizes}
            alt={portrait.alt}
            tag={portrait.tag}
          />
        </Reveal>
      </div>
    </header>
  );
};

export default Hero;
