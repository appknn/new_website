import { githubUrl, projects } from './portfolio'

export default function App() {
  return (
    <main>
      <nav aria-label="Portfolio">
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href={githubUrl}>GitHub </a>
      </nav>

      <header>
        <h1>Rahul Krishna</h1>
        <p className="intro">
          I build software and work with data, drawing on my background in science and laboratory analysis.
        </p>
        <a className="button" href="#projects">Explore my work [G</a>
      </header>

      <section id="projects">
        <h2>Selected projects</h2>
        <div className="grid">
          {projects.map(({ name, stack, description, url }) => (
            <article key={name}>
              <p className="stack">{stack}</p>
              <h3>{name}</h3>
              <p>{description}</p>
              {url && <a href={url}>View project </a>}
            </article>
          ))}
        </div>
      </section>

      <section id="experience">
        <h2>Experience</h2>
        <article>
          <h3>Lab Analyst</h3>
          <p>Worked in laboratory analysis and used Python as part of the role.</p>
        </article>
      </section>

      <footer><a href={githubUrl}>Find me on GitHub </a></footer>
    </main>
  )
}
