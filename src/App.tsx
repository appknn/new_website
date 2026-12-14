import {
  FaEnvelope,
  FaFlask,
  FaGithub,
  FaLinkedinIn,
  FaSeedling,
} from "react-icons/fa";
import { githubUrl, projects, upcomingProjects } from "./portfolio";

export default function App() {
  return (
    <main>
      <nav id="home" className="site-nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <header className="hero">
        <p className="hero-greeting">Hi, my name is</p>
        <h1>Rahul Krishna</h1>
      </header>

      <section id="experience" className="showcase-section">
        <h2>Experience</h2>

        <article className="showcase-row">
          <a
            className="showcase-icon"
            href="https://uogbeans.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit the Dry Bean Breeding and Computational Biology program (opens in a new tab)"
          >
            <FaSeedling aria-hidden="true" />
          </a>

          <div>
            <h3>Software Developer</h3>
            <p className="showcase-org">
              Dry Bean Breeding &amp; Computational Biology
            </p>
            <p>
              Built the backend for BeanGPT, a Python tool that turns
              machine-learning yield predictions into actionable recommendations
              for dry bean breeders.
            </p>
            <ul className="tech-tags" aria-label="Technologies used">
              <li>Python</li>
              <li>R</li>
              <li>SQL</li>
              <li>GitHub</li>
              <li>CI/CD</li>
            </ul>
          </div>
        </article>

        <article className="showcase-row">
          <a
            className="showcase-icon"
            href="https://uwaterloo.ca/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit the University of Waterloo (opens in a new tab)"
          >
            <FaFlask aria-hidden="true" />
          </a>

          <div>
            <h3>Laboratory Analyst</h3>
            <p className="showcase-org">University of Waterloo</p>
            <p>
              Validated analytical results and wrote Python scripts to automate
              data processing and quality-control checks.
            </p>
            <ul className="tech-tags" aria-label="Technologies used">
              <li>Python</li>
              <li>Excel</li>
              <li>LIMS</li>
            </ul>
          </div>
        </article>
      </section>

      {[
        { id: "projects", title: "Projects", items: projects },
        {
          id: "coming-soon",
          title: "I'm working on...",
          items: upcomingProjects,
        },
      ].map(({ id, title, items }) => (
        <section id={id} className="showcase-section" key={id}>
          <h2>{title}</h2>

          {items.map(({ name, stack, description, url }) => (
            <article className="showcase-row" key={name}>
              {url ? (
                <a
                  className="showcase-icon"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${name} on GitHub (opens in a new tab)`}
                >
                  <FaGithub aria-hidden="true" />
                </a>
              ) : (
                <span aria-hidden="true" />
              )}

              <div>
                <h3>{name}</h3>
                <p>{description}</p>
                <ul className="tech-tags" aria-label="Technologies used">
                  {stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>
      ))}

      <footer id="contact" className="contact-footer">
        <nav className="contact-links" aria-label="Contact links">
          <a href="mailto:rahulvinodkr@gmail.com" aria-label="Email Rahul">
            <FaEnvelope aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/rahul-krishna1401/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
          >
            <FaLinkedinIn aria-hidden="true" />
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
          >
            <FaGithub aria-hidden="true" />
          </a>
        </nav>
      </footer>
    </main>
  );
}
