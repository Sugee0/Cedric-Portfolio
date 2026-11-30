import Hero from "../components/hero";
import ProjectCard from "../components/project-card";
import AcademicWork from "../components/academic-work";
import Contact from "../components/contact";
import Navigation from "./navigation";
import StudioEffects from "../components/studio-effects";
import TechIcon from "../components/tech-icon";

import { projects, profile, skills } from "../content/portfolio";

const container = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" tabIndex={-1} />
      <Navigation />
      <StudioEffects />
      <main id="main" tabIndex={-1} className={container}>
        <Hero />
        <div className="editorial-strip" aria-label="Areas of interest"><span className="strip-label">Explore my interests</span><span>Software development</span><span aria-hidden="true">✳</span><span>Web development</span><span aria-hidden="true">✳</span><span>Creative design</span></div>
        <section aria-labelledby="work" className="border-t border-border py-10 sm:py-14 lg:py-20">
          <p className="editorial-kicker">01 / Projects</p>
          <div className="work-heading"><h2 id="work" tabIndex={-1}>Selected work</h2><p className="section-note">Two projects, from desktop software to data analytics.</p></div>
          <div className="bento-projects">
            {projects.map((project, index) => (
              <ProjectCard key={project.url} project={project} index={index} />
            ))}
            <aside className="studio-note"><p>Explore the code, experiments and academic work behind these projects.</p><a href={profile.github}>More on GitHub <span aria-hidden="true">↗</span></a></aside>
          </div>
        </section>
        <section aria-labelledby="stack" className="border-t border-border py-10 sm:py-14 lg:py-20">
          <p className="editorial-kicker">02 / Tools</p>
          <div className="work-heading"><h2 id="stack">Tech stack</h2><p className="section-note">The tools I use to turn ideas into working projects.</p></div>
          <dl className="stack-grid mt-6">
            {skills.map(([category, tools], index) => (
              <div key={category} className="stack-card">
                <dt className="font-semibold"><span className="tech-icon-row"><TechIcon index={index} /><span aria-hidden="true" className="stack-index">{String(index + 1).padStart(2, "0")} /</span></span>{category}</dt>
                <dd className="stack-tools text-muted">{tools.split(", ").map(tool => <span key={tool}>{tool}</span>)}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="about" className="grid gap-6 border-t border-border py-10 sm:py-14 md:grid-cols-[1fr_2fr] lg:py-20">
          <div><p className="editorial-kicker">03 / Profile</p><h2 id="about" tabIndex={-1}>About me</h2></div>
          <div className="about-panel min-w-0 max-w-prose space-y-4 text-base text-muted sm:text-lg"><p className="profile-eyebrow">01 / A little background</p>
            {profile.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
        <AcademicWork />
        <section aria-labelledby="resume" className="editorial-resume grid items-center gap-5 p-5 sm:grid-cols-[1fr_auto] sm:p-8 lg:p-10">
          <div><p className="editorial-kicker">05 / Résumé</p><h2 id="resume" tabIndex={-1}>The full picture.</h2><p className="mt-3 max-w-prose">Download my résumé for a summary of my education, projects and technical skills.</p></div>
          <a href="/Cedric_Dela_Cruz_Resume.pdf" download="Cedric_Dela_Cruz_Resume.pdf" className="hero-action inline-flex min-h-12 items-center justify-center gap-2 px-5 font-semibold hover:underline">Download Résumé (PDF) <span aria-hidden="true">↓</span></a>
        </section>
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className={container + " flex flex-wrap items-center justify-between gap-x-6 py-4 text-sm text-muted"}>
          <p className="footer-signature"><span aria-hidden="true">✳</span> © {profile.name}</p>
          <a href="#top" className="inline-flex min-h-11 items-center underline underline-offset-4">Back to top</a>
        </div>
      </footer>
    </>
  );
}
