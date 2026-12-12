import { site } from "@/src/data/site";
import Reveal from "@/src/components/Reveal";

const ClientWork = () => {
  return (
    <section
      className="band band--espresso"
      aria-labelledby="clients-title"
    >
      <div className="container">
        <div className="section-head">
          <div className="section-head__main">
            <p className="label section-head__eyebrow">
              <span className="hero__dot" aria-hidden="true" />
              <span>Past engagements</span>
            </p>
            <h2 className="section-head__title" id="clients-title">
              Clients
            </h2>
          </div>
          <p className="section-head__meta muted">
            Anonymised to respect confidentiality — the shape of the work, not
            the names.
          </p>
        </div>

        <Reveal>
          <div className="client-list">
            {site.clientWork.map((item) => (
              <div className="client-row" key={item.desc}>
                <span className="client-row__desc">{item.desc}</span>
                <span className="client-row__stack">{item.stack}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ClientWork;
