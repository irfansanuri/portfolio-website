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
          <h2 className="section-head__title" id="edu-title">
            Credentials
          </h2>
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
