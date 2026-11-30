import Hero from "../components/hero";
import ProjectCard from "../components/project-card";
import AcademicWork from "../components/academic-work";
import Contact from "../components/contact";
import Navigation from "./navigation";

import { projects, profile, skills } from "../content/portfolio";

const container = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" tabIndex={-1} />
      <Navigation />
      <main id="main" tabIndex={-1} className={container}>
        <Hero />
        <div className="editorial-strip" aria-label="Areas of interest"><span>Software development</span><span aria-hidden="true">✳</span><span>Web development</span><span aria-hidden="true">✳</span><span>Creative design</span></div>
        <section aria-labelledby="work" className="border-t border-border py-10 sm:py-14 lg:py-20">
          <p className="editorial-kicker">01 / Projects</p>
          <h2 id="work" tabIndex={-1} className="text-2xl font-semibold md:text-3xl">Selected work</h2>
          <div className="mt-8 grid grid-cols-1 gap-10 md:mt-12 md:gap-14">
            {projects.map((project, index) => (
              <ProjectCard key={project.url} project={project} index={index} />
            ))}
          </div>
        </section>
        <section aria-labelledby="stack" className="border-t border-border py-10 sm:py-14 lg:py-20">
          <p className="editorial-kicker">02 / Tools</p>
          <h2 id="stack" className="text-2xl font-semibold md:text-3xl">Tech stack</h2>
          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            {skills.map(([category, tools]) => (
              <div key={category} className="border-l-2 border-accent pl-4">
                <dt className="font-semibold">{category}</dt>
                <dd className="mt-1 text-muted">{tools}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="about" className="grid gap-6 border-t border-border py-10 sm:py-14 md:grid-cols-[1fr_2fr] lg:py-20">
          <div><p className="editorial-kicker">03 / Profile</p><h2 id="about" tabIndex={-1}>About me</h2></div>
          <div className="min-w-0 max-w-prose space-y-4 text-base text-muted sm:text-lg">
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
          <p>© {profile.name}</p>
          <a href="#top" className="inline-flex min-h-11 items-center underline underline-offset-4">Back to top</a>
        </div>
      </footer>
    </>
  );
}
