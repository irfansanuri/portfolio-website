import { useEffect, useState } from "react";
import Head from "next/head";

import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Marquee from "@/src/components/Marquee";
import About from "@/src/components/About";
import Skills from "@/src/components/Skills";
import FeaturedWork from "@/src/components/FeaturedWork";
import Numbers from "@/src/components/Numbers";
import Education from "@/src/components/Education";
import ClientWork from "@/src/components/ClientWork";
import Contact from "@/src/components/Contact";
import Footer from "@/src/components/Footer";
import { site } from "@/src/data/site";
import { getFeaturedProjects } from "@/src/lib/projects";

const SECTIONS = ["about", "skills", "work", "education", "contact"];

export default function Home({ projects }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const probe = window.scrollY + 160;
      let current = "";
      SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && probe >= el.offsetTop) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Head>
        <title>{`${site.name} — Full-Stack Developer`}</title>
        <meta
          name="description"
          content="Irfan Sanuri — Full-Stack Developer. Django & FastAPI backends, React & Next frontends, and AWS infrastructure, with a focus on system design."
        />
        <meta property="og:title" content={`${site.name} — Full-Stack Developer`} />
        <meta
          property="og:description"
          content="Django & FastAPI backends, React & Next frontends, and AWS infrastructure — with a focus on system design."
        />
        <meta property="og:type" content="website" />
      </Head>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar activeSection={active} />

      <main id="main" className="home">
        <Hero />
        <Marquee items={site.marquee} />
        <About />
        <Skills />
        <FeaturedWork projects={projects} />
        <Numbers />
        <Education />
        <ClientWork />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: { projects: getFeaturedProjects() },
  };
}
