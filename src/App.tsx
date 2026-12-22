import { useEffect } from "react";
import Navbar from "./components/Navbar";
import ProjectCard from "./components/ProjectCard";
import SectionLabel from "./components/SectionLabel";
import { projects } from "./data/projects";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

const expertise = [
  {
    number: "01",
    title: "Frontend development",
    detail:
      "Building responsive, accessible and maintainable interfaces with a focus on performance, usability and clean implementation.",
    tools: "React / TypeScript / JavaScript / Tailwind CSS",
  },
  {
    number: "02",
    title: "WordPress development",
    detail:
      "Developing custom themes, extending functionality and building content-driven websites tailored to business needs.",
    tools: "WordPress / PHP / Gutenberg / REST API",
  },
  {
    number: "03",
    title: "SEO & search optimisation",
    detail:
      "Improving search visibility through technical SEO, on-page optimisation, content architecture, structured data and modern search strategies.",
    tools: "Technical SEO / On-page SEO / Schema / Performance",
  },
  {
    number: "04",
    title: "GEO & AEO",
    detail:
      "Applying Generative Engine Optimisation and Answer Engine Optimisation practices to improve content discoverability, clarity and accessibility across AI-powered search and answer platforms.",
    tools: "GEO / AEO / Structured Content / Entity Optimisation",
  },
  {
    number: "05",
    title: "Web applications",
    detail:
      "Developing practical digital products with API integrations, structured data and reliable application workflows.",
    tools: "Next.js / Node.js / Supabase / MongoDB",
  },
];

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".reveal, .expertise-row, .section-heading, .projects-note, .project-card",
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Analytics />
      <SpeedInsights />
      <Navbar />

      <main id="top">
        {/* HERO */}
        <section className="hero shell">
          <div className="hero-topline">
            <p className="eyebrow">
              FRONTEND DEVELOPER <span>/</span> PAKISTAN
            </p>
            <p className="hero-index">PORTFOLIO — 2026</p>
          </div>

          <div className="hero-content">
            <p className="hero-kicker">
              Thoughtful design. Considered development.
            </p>

            <h1>
              Building digital
              <br />
              experiences that <span>make sense.</span>
            </h1>

            <div className="hero-bottom">
              <p className="hero-intro">
                I’m Muneeb, a frontend developer with 5+ years of experience
                building websites and digital products. From custom WordPress
                solutions to modern React applications, I focus on creating
                interfaces that look good, work well and serve a purpose.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  Explore my work <span>↘</span>
                </a>

                <a className="button button-quiet" href="#about">
                  A little about me <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-foot">
            <span>SCROLL TO EXPLORE</span>
            <span className="hero-foot-line" />
            <span>01 — 04</span>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="work-section section shell" id="work">
          <div className="section-heading">
            <SectionLabel number="01">SELECTED WORK</SectionLabel>

            <p>
              A selection of digital products, web applications and custom
              websites built across different technologies.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.number}
                project={project}
                featured={index === 0}
              />
            ))}
          </div>

          <p className="projects-note">
            <span className="accent-dot" />
            More projects and experiments coming soon.
          </p>
        </section>

        {/* ABOUT */}
        <section className="about-section section" id="about">
          <div className="shell about-layout">
            <div className="about-heading reveal">
              <SectionLabel number="02">A LITTLE ABOUT ME</SectionLabel>

              <h2>
                Good work starts
                <br />
                with <span>good thinking.</span>
              </h2>
            </div>

            <div className="about-copy reveal reveal-delay-1">
              <p className="about-lead">
                I'm a frontend developer with over five years of professional
                experience building, maintaining and optimising websites, with a
                growing focus on modern web applications and digital products.
              </p>

              <p>
                My journey started with WordPress, working on websites, custom
                themes and tailored functionality. Over time, I've expanded into
                React, TypeScript and modern frontend development, building
                applications that go beyond traditional websites.
              </p>

              <p>
                Search engine optimisation has also been an important part of my
                work. My experience covers technical SEO, on-page optimisation,
                website architecture, indexing, structured data and performance
                improvements.
              </p>

              <p>
                I'm also exploring the evolving landscape of AI-driven search
                and discovery. This includes Generative Engine Optimisation
                (GEO) and Answer Engine Optimisation (AEO), focusing on making
                websites and their content more accessible, understandable and
                discoverable across AI-powered search engines and answer
                platforms.
              </p>

              <p>
                Through WebDevStore, my independent web development brand, I
                bring together frontend engineering, WordPress development and
                search optimisation to build websites that are designed to
                perform as well as they look.
              </p>

              <div className="about-facts">
                <div>
                  <span>BASED IN</span>
                  <strong>Rawalpindi, Pakistan</strong>
                </div>

                <div>
                  <span>EXPERIENCE</span>
                  <strong>5+ Years</strong>
                </div>

                <div>
                  <span>BRAND</span>
                  <strong>WebDevStore</strong>
                </div>

                <div>
                  <span>FOCUS</span>
                  <strong>Development & Search Optimisation</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERTISE */}
        <section className="expertise-section section shell" id="expertise">
          <div className="section-heading">
            <SectionLabel number="03">WHAT I DO</SectionLabel>

            <p>
              Combining practical development experience, search optimisation
              and modern technologies to build useful digital experiences.
            </p>
          </div>

          <div className="expertise-list">
            {expertise.map((item) => (
              <article className="expertise-row" key={item.number}>
                <span className="expertise-number">{item.number}</span>

                <h3>{item.title}</h3>

                <p>{item.detail}</p>

                <span className="expertise-tools">{item.tools}</span>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section section shell" id="contact">
          <SectionLabel number="04">HAVE A PROJECT IN MIND?</SectionLabel>

          <div className="contact-content">
            <div className="contact-heading reveal">
              <h2>
                Let’s make
                <br />
                something <span>useful.</span>
              </h2>
            </div>

            <div className="contact-side reveal reveal-delay-1">
              <p>
                Have an idea, a challenge or an opportunity? I'm always
                interested in discussing meaningful projects and collaborations.
              </p>

              <a
                className="contact-email"
                href="mailto:webdevstorepk@gmail.com"
              >
                webdevstorepk@gmail.com <span>↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer shell reveal">
        <div className="footer-brand">
          <a className="wordmark" href="#top">
            MUNEEB<span>.</span>
          </a>

          <span className="footer-brand-divider">/</span>

          <span className="footer-secondary-brand">WEBDEVSTORE</span>
        </div>

        <p>Designed with intent. Built with care.</p>

        <div className="footer-links">
          <a
            href="https://github.com/mmuneeb1000"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/m-muneeb-a9984633b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <a href="mailto:webdevstorepk@gmail.com">Email ↗</a>
        </div>

        <span className="copyright">© {new Date().getFullYear()} Muneeb</span>
      </footer>
    </>
  );
}
