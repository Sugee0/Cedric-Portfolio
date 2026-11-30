import Image from "next/image";
import { profile } from "../content/portfolio";

export default function Hero() {
  return (
    <section data-studio-surface="light" aria-label="Introduction" className="hero grid grid-cols-1 items-center gap-6 py-8 sm:py-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8 lg:py-20">
      <div aria-hidden="true" className="studio-spotlight" />
      <div aria-hidden="true" className="hero-atmosphere"><span /><span /></div>
      <div className="min-w-0">
        <p className="hero-role mb-3 font-mono text-sm sm:mb-5">{profile.role}</p>
        <h1 className="hero-name"><span className="hero-line">{profile.firstNames}</span><span className="surname">{profile.surname}.</span></h1>
        <div className="editorial-rule" aria-hidden="true" />
        <p className="hero-intro mt-4 max-w-md text-base sm:mt-6 sm:text-lg">
          {profile.introduction}
        </p>
        <div className="hero-actions mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-4">
          <a href="#work" className="hero-action inline-flex min-h-12 items-center justify-center gap-4 px-5 font-bold hover:underline">View my work <span className="action-arrow" aria-hidden="true">↗</span></a>
          <a href="#contact" className="inline-flex min-h-12 items-center justify-center border border-current px-5 hover:underline">Email me</a>
          <a href="/Cedric_Dela_Cruz_Resume.pdf" download="Cedric_Dela_Cruz_Resume.pdf" className="inline-flex min-h-12 items-center justify-center gap-2 border border-current px-5 font-semibold hover:underline">Download Résumé <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <figure className="portrait-stage">
        <div className="portrait-frame">
          <span className="portrait-corner" aria-hidden="true" />
          <Image src="/cedric.webp" width={600} height={600} unoptimized loading="eager" alt={`Portrait of ${profile.name}`} />
        </div>
        <figcaption className="portrait-caption font-mono text-muted">COMPUTER SCIENCE / PHILIPPINES</figcaption>
      </figure>
    </section>
  );
}
