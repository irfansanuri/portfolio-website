import Link from "next/link";
import { site } from "@/src/data/site";

const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
  </svg>
);

const IconGitHub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
  </svg>
);

const IconMail = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2.75" y="5.25" width="18.5" height="13.5" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
);

const IconCV = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 3h7l5 5v13H6z" />
    <path d="M13 3v5h5" />
    <path d="M9 13h6M9 17h4" />
  </svg>
);

const Footer = () => {
  const year = new Date().getFullYear();
  const linkedIn = site.socials.find((s) => s.label === "LinkedIn");
  const github = site.socials.find((s) => s.label === "GitHub");

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Link href="/" className="footer__brand">
          Irfan Sanuri
        </Link>

        <nav className="footer__socials" aria-label="Social links">
          {linkedIn && (
            <a
              className="footer__icon"
              href={linkedIn.href}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <IconLinkedIn />
            </a>
          )}
          {github && (
            <a
              className="footer__icon"
              href={github.href}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <IconGitHub />
            </a>
          )}
          <a
            className="footer__icon"
            href={`mailto:${site.email}`}
            aria-label="Email"
          >
            <IconMail />
          </a>
          <a
            className="footer__icon"
            href={site.cvPath}
            download
            aria-label="Download CV"
          >
            <IconCV />
          </a>
        </nav>

        <p className="footer__copy">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
};
export default Footer;
