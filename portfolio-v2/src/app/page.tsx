import Image from "next/image";
import Navigation from "./navigation";

import { projects, archive, coursework, email, profile, skills } from "../content/portfolio";

const container = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" tabIndex={-1} />
      <Navigation />
      <main id="main" tabIndex={-1} className={container}>
        <section aria-label="Introduction" className="hero grid grid-cols-1 items-center gap-6 py-8 sm:py-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8 lg:py-20">
          <div className="min-w-0">
            <p className="hero-role mb-3 font-mono text-sm sm:mb-5">{profile.role}</p>
            <h1 className="hero-name">{profile.firstNames}<br /><span className="surname">{profile.surname}</span></h1>
            <p className="mt-4 max-w-md text-base sm:mt-6 sm:text-lg">
              {profile.introduction}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-4">
              <a href="#work" className="hero-action inline-flex min-h-12 items-center justify-center gap-4 px-5 font-bold hover:underline">View my work <span aria-hidden="true">↗</span></a>
              <a href={`mailto:${email}`} className="inline-flex min-h-12 items-center justify-center border border-current px-5 hover:underline">Email me</a>
            </div>
          </div>
          <div className="portrait-stage">
            <div className="portrait-frame">
              <Image src="/cedric.webp" width={600} height={600} unoptimized loading="eager" alt={`Portrait of ${profile.name}`} />
            </div>
          </div>
        </section>
        <section aria-labelledby="work" className="border-t border-border py-10 sm:py-14 lg:py-20">
          <h2 id="work" tabIndex={-1} className="text-2xl font-semibold md:text-3xl">Selected work</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:mt-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <article key={project.url} className="project-card flex min-w-0 flex-col overflow-hidden border border-border bg-surface">
                <a href={project.image} aria-label={`Open full-size screenshot of ${project.title}`} className={`project-preview ${project.previewClass} relative block overflow-hidden border-b border-border focus-visible:-outline-offset-4`}>
                  <Image src={project.image} alt={project.alt} fill unoptimized className="object-contain" />
                  <span aria-hidden="true" className="absolute bottom-2 right-2 rounded bg-background px-2 py-1 text-xs text-foreground">Full size ↗</span>
                </a>
                <div className="flex grow flex-col items-start gap-3 p-4 sm:p-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">{String(index + 1).padStart(2, "0")} / {project.stack}</p>
                  <h3 className="text-balance text-xl sm:text-2xl font-semibold leading-tight tracking-tight">{project.title}</h3>
                  <p className="text-muted">{project.description}</p>
                  <details className="w-full border-t border-border pt-2">
                    <summary className="min-h-11 cursor-pointer py-3 font-semibold text-accent">Read case study</summary>
                    <dl className="space-y-3 pb-3 text-sm">
                      {project.study.map(([label, detail]) => (
                        <div key={label}>
                          <dt className="font-semibold">{label}</dt>
                          <dd className="mt-1 text-muted">{detail}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                  <a href={project.url} className="mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline underline-offset-4">
                    View source <span aria-hidden="true">↗</span><span className="sr-only"> for {project.title}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="stack" className="border-t border-border py-10 sm:py-14 lg:py-20">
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
          <h2 id="about" tabIndex={-1} className="self-start text-2xl font-semibold md:text-3xl">About me</h2>
          <div className="min-w-0 max-w-prose space-y-4 text-base text-muted sm:text-lg">
            {profile.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
        <section aria-labelledby="academic" className="border-t border-border py-10 sm:py-14 lg:py-20">
          <h2 id="academic" className="text-2xl font-semibold md:text-3xl">Academic work</h2>
          <details className="mt-5 rounded-xl border border-border bg-surface px-3 sm:px-5">
            <summary className="min-h-11 cursor-pointer py-4 font-semibold">Browse coursework</summary>
            <div className="grid gap-6 border-t border-border py-5 md:grid-cols-2">
              {Object.entries(coursework).map(([term, assignments]) => (
                <div key={term}>
                  <h3 className="mb-2 text-xl font-semibold">{term}</h3>
                  <ul className="divide-y divide-border">
                    {assignments.map(([title, path]) => (
                      <li key={path}>
                        <a href={archive + encodeURI(path)} className="flex min-h-11 items-center py-2 text-accent underline underline-offset-4">
                          {title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </section>
        <section aria-labelledby="contact" className="border-t border-border py-10 sm:py-14 lg:py-20">
          <h2 id="contact" tabIndex={-1} className="text-2xl font-semibold md:text-3xl">Contact</h2>
          <div className="mt-6 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
            <a href={`mailto:${email}`} className="inline-flex min-h-11 max-w-full items-center [overflow-wrap:anywhere] text-accent underline underline-offset-4">{email}</a>
            <a href={profile.github} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">GitHub profile</a>
          </div>
        </section>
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
