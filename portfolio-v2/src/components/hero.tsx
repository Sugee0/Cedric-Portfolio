import { profile } from "../content/portfolio";

export default function Hero() {
  return (
    <section data-studio-surface="light" aria-label="Introduction" className="hero project-first-intro">
      <div aria-hidden="true" className="studio-spotlight" />
      <div aria-hidden="true" className="hero-atmosphere"><span /><span /></div>
      <div className="min-w-0">
        <p className="hero-role mb-3 font-mono text-sm sm:mb-5">{profile.name} · Computer Science</p>
        <h1 className="hero-name"><span className="hero-line">I build tools that</span><span className="surname">organize information.</span></h1>
        <div className="editorial-rule" aria-hidden="true" />
        <p className="hero-intro mt-4 max-w-md text-base sm:mt-6 sm:text-lg">
          I built a Python library catalog and cleaned the data behind a team sales dashboard.
        </p>
        <div className="project-first-links">
          <a href="#contact" className="inline-flex min-h-11 items-center underline underline-offset-4">Email me</a>
          <a href="/Cedric_Dela_Cruz_Resume.pdf" download="Cedric_Dela_Cruz_Resume.pdf" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">Download Résumé <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
