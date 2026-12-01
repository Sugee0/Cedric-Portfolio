import Hero from "../components/hero";
import ProjectCard from "../components/project-card";
import AcademicWork from "../components/academic-work";
import Contact from "../components/contact";
import Navigation from "./navigation";
import TechIcon from "../components/tech-icon";
import { projects, profile, skills } from "../content/portfolio";

const container = "page-shell";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" tabIndex={-1} />
      <Navigation />
      <main id="main" tabIndex={-1} className={container}>
        <Hero />
        <section aria-labelledby="work" className="work-section section-block">
          <div className="work-heading">
            <h2 id="work" tabIndex={-1}>Selected <em>work.</em></h2>
            <p className="section-note">A desktop app and a team data project, with the code and case studies for both.</p>
          </div>
          <div className="bento-projects">
            {projects.map(project => <ProjectCard key={project.url} project={project} />)}
          </div>
          <a className="text-link work-archive" href={profile.github}>More on GitHub</a>
        </section>
        <section aria-labelledby="stack" className="section-block">
          <div className="work-heading"><h2 id="stack">My <em>toolkit.</em></h2></div>
          <dl className="stack-grid">
            {skills.map(([category, tools], index) => (
              <div key={category} className="stack-card">
                <dt><TechIcon index={index} />{category}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="about" className="section-block about-layout">
          <h2 id="about" tabIndex={-1}>About <em>me.</em></h2>
          <div className="about-panel">
            {profile.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
        <AcademicWork />
        <section aria-labelledby="resume" className="editorial-resume">
          <div><h2 id="resume" tabIndex={-1}>The full <em>picture.</em></h2><p>My education, projects and technical skills in one PDF.</p></div>
          <a href="/Cedric_Dela_Cruz_Resume.pdf" download="Cedric_Dela_Cruz_Resume.pdf" className="press-button">Download Résumé (PDF)</a>
        </section>
        <Contact />
      </main>
      <footer>
        <div className={container + " footer-inner"}>
          <p className="footer-signature"><span className="brand-flower" aria-hidden="true" /> © {profile.name}</p>
          <a href="#top" className="text-link">Back to top</a>
        </div>
      </footer>
    </>
  );
}
