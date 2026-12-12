import { useState } from "react";
import { site } from "@/src/data/site";
import Reveal from "@/src/components/Reveal";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "#";

  return (
    <section
      id="contact"
      className="band band--espresso"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="section-head">
          <div className="section-head__main">
            <p className="label section-head__eyebrow">
              <span className="hero__dot" aria-hidden="true" />
              <span>Let&apos;s talk</span>
            </p>
            <h2 className="section-head__title" id="contact-title">
              Contact
            </h2>
          </div>
          <p className="section-head__meta muted">{site.availability}</p>
        </div>

        <div className="contact__grid">
          <Reveal>
            <p className="contact__lead">
              Building something interesting, or need someone to think through a
              system with? I&apos;d like to hear about it.
            </p>

            <div className="contact__channels">
              <a className="contact__link" href={`mailto:${site.email}`}>
                <span className="contact__link-key">Email</span>
                {site.email}
              </a>
              {site.socials.map((s) => (
                <a
                  className="contact__link"
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact__link-key">{s.label}</span>
                  {s.href.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              className="contact__form"
              action={endpoint}
              method="POST"
              encType="multipart/form-data"
            >
              <div className="contact__row">
                <div className="field">
                  <label className="field__label" htmlFor="name">
                    Name
                  </label>
                  <input
                    className="field__input"
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={onChange}
                  />
                </div>
                <div className="field">
                  <label className="field__label" htmlFor="email">
                    Email
                  </label>
                  <input
                    className="field__input"
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={onChange}
                  />
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="subject">
                  Subject
                </label>
                <input
                  className="field__input"
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={onChange}
                />
              </div>

              <div className="field">
                <label className="field__label" htmlFor="message">
                  Message
                </label>
                <textarea
                  className="field__input"
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={onChange}
                />
              </div>

              <div>
                <button className="btn btn--outline" type="submit">
                  Send message
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
