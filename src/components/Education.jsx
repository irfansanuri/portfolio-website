import { site } from "@/src/data/site";
import Reveal from "@/src/components/Reveal";

const Education = () => {
  return (
    <section
      id="education"
      className="band band--cream"
      aria-labelledby="edu-title"
    >
      <div className="container">
        <div className="section-head">
          <div className="section-head__main">
            <p className="label section-head__eyebrow">
              <span className="hero__dot" aria-hidden="true" />
              <span>Education &amp; certifications</span>
            </p>
            <h2 className="section-head__title" id="edu-title">
              Credentials
            </h2>
          </div>
        </div>

        <Reveal>
          <div className="edu">
            {site.education.map((item) => (
              <div className="edu__item" key={item.title}>
                <span className="edu__badge" aria-hidden="true">
                  {item.badge}
                </span>
                <div>
                  <h3 className="edu__title">{item.title}</h3>
                  <p className="edu__meta">{item.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Education;
