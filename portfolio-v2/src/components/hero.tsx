import Image from "next/image";
import { profile } from "../content/portfolio";

export default function Hero() {
  return (
    <section className="hero" data-studio-surface="print" aria-label="Introduction">
      <div className="hero-copy">
        <p className="hero-role"><span className="ink-swatches" aria-hidden="true"><i /><i /><i /></span> Software &amp; web development</p>
        <h1 className="hero-name">
          <span className="hero-line">{profile.firstNames}</span>{" "}
          <span className="surname">{profile.surname}.</span>
        </h1>
        <p className="hero-intro">{profile.introduction}</p>
        <div className="hero-actions">
          <a href="#work" className="press-button">View my work</a>
          <a href="#contact" className="secondary-button">Email me</a>
          <a href="/Cedric_Dela_Cruz_Resume.pdf" download="Cedric_Dela_Cruz_Resume.pdf" className="text-link">Download Résumé</a>
        </div>
      </div>
      <div className="hero-art">
        <div className="print-board">
          <div className="board-face" aria-hidden="true" />
          <div className="board-grid" aria-hidden="true" />
          <div className="record-print" aria-hidden="true" />
          <div className="dot-print" aria-hidden="true" />
          <figure className="portrait-stage">
            <div className="portrait-frame">
              <Image src="/cedric.webp" width={600} height={600} sizes="(max-width: 639px) 144px, 250px" unoptimized loading="eager" alt={`Portrait of ${profile.name}`} />
            </div>
          </figure>
          <div className="flower-print" aria-hidden="true">
            <div className="flower-petal" />
            <div className="flower-face"><i /><i /><b /></div>
          </div>
          <div className="registration" aria-hidden="true" />
        </div>
        <div className="art-caption">
          <span className="art-location">Philippines</span>
          <span className="ink-hint"><span className="mouse-hint">Hover to light up ink · click to stamp</span><span className="touch-hint">Tap to stamp</span></span>
        </div>
      </div>
    </section>
  );
}
