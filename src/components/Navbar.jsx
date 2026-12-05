import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/router";
import { site } from "@/src/data/site";

const MENU = "M4 7h16M4 12h16M4 17h16";
const CLOSE = "M18 6 6 18M6 6l12 12";

export default function Navbar({ activeSection = "" }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const onProjects = router.pathname.startsWith("/projects");

  const isActive = (item) => {
    if (item.href === "/projects") return onProjects;
    if (!onProjects && item.href.includes("#")) {
      return Boolean(activeSection) && item.href.endsWith(`#${activeSection}`);
    }
    return false;
  };

  return (
    <nav className="nav" aria-label="Primary">
      <div className="container nav__inner">
        <Link href="/" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__monogram" aria-hidden="true">
            IS
          </span>
          <span className="nav__name">Irfan Sanuri</span>
        </Link>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={open ? CLOSE : MENU} />
          </svg>
        </button>

        <div className={`nav__links ${open ? "open" : ""}`} id="nav-links">
          {site.nav.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav__link ${active ? "nav__link--active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            className="btn btn--solid nav__cta"
            href={site.cvPath}
            download
            onClick={() => setOpen(false)}
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
