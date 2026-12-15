import Arrow from "../components/arrow";
import Hero from "../components/hero";
import ProjectCard from "../components/project-card";
import AcademicWork from "../components/academic-work";
import Contact from "../components/contact";
import Navigation from "./navigation";
import { projects, profile, skills } from "../content/portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="top" tabIndex={-1} />
      <Navigation />
      <main id="main" tabIndex={-1} className="wrap">
        <Hero />
        <section aria-labelledby="work" className="block-section">
          <div className="section-title">
            <h2 id="work" tabIndex={-1}>
              Selected work
            </h2>
            <a href={profile.github}>
              GitHub <Arrow />
            </a>
          </div>
          <div className="projects">
            {projects.map((project, index) => (
              <ProjectCard key={project.url} project={project} index={index} />
            ))}
          </div>
        </section>
        <section aria-labelledby="about" className="block-section bio">
          <div>
            <h2 id="about" tabIndex={-1}>
              About me
            </h2>
            {profile.about.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <div className="education">
              <strong>BS Computer Science</strong>
              <br />
              City College of Angeles
            </div>
          </div>
          <div>
            <h2 id="stack">Tools I use</h2>
            <dl>
              {skills.map(([name, list]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{list}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <AcademicWork />
        <section
          className="block-section section-title"
          aria-labelledby="resume"
        >
          <h2 id="resume" tabIndex={-1}>
            Résumé
          </h2>
          <a
            className="action"
            href="/Cedric_Dela_Cruz_Resume.pdf"
            download="Cedric_Dela_Cruz_Resume.pdf"
          >
            Download Résumé (PDF) <Arrow direction="down" />
          </a>
        </section>
        <Contact />
      </main>
      <footer className="wrap">
        <p>© {profile.name}</p>
        <a href="#top">
          Back to top <Arrow direction="up" />
        </a>
      </footer>
    </>
  );
}
