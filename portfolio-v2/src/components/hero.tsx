import Arrow from "../components/arrow";
import { profile, skills } from "../content/portfolio";
import { Portrait, ToolStrip } from "./interactions";

export default function Hero() {
  return (
    <>
      <section className="hero" aria-label="Introduction">
        <Portrait />
        <div>
          <p className="availability">Open to internships · January 2027</p>
          <h1 className="hero-name">
            {profile.firstNames} <span>{profile.surname}</span>
          </h1>
          <p className="role">
            Software development <span>/</span> Data analytics
          </p>
          <p className="intro">{profile.introduction}</p>
          <div className="actions">
            <a
              className="action primary"
              href="/Cedric_Dela_Cruz_Resume.pdf"
              download="Cedric_Dela_Cruz_Resume.pdf"
            >
              Download résumé{" "}
              <svg
                aria-hidden="true"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.8"
              >
                <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
              </svg>
            </a>
            <a className="action" href="#contact">
              Email me{" "}
              <span aria-hidden="true">
                <Arrow />
              </span>
            </a>
            <a
              className="github"
              href={profile.github}
              aria-label="GitHub profile"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="23"
                height="23"
                fill="currentColor"
              >
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.25c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.32c0 .32.22.7.83.58A12 12 0 0 0 12 .5" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <ToolStrip tools={skills.flatMap(([, list]) => list.split(", "))} />
    </>
  );
}
