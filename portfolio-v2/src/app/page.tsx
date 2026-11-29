import Image from "next/image";

const projects = [
  {
    title: "Library Management System",
    stack: "Python / OOP",
    description: "A Python application for adding, finding, updating, and removing books from a library catalog.",
    image: "/library.webp",
    previewClass: "library-preview",
    alt: "Library menu with options to add, delete, list, and update books",
    url: "https://github.com/Sugee0/Library-Management",
  },
  {
    title: "E-commerce Sales Dashboard",
    stack: "SQL / Power BI",
    description: "I cleaned the data for this SQL and Power BI project exploring sales trends, payment methods, and customer ratings.",
    image: "/analytics.webp",
    previewClass: "dashboard-preview",
    alt: "Sales dashboard showing order trends, payment types, and product ratings",
    url: "https://github.com/MrZeeGaming/DataAnalyticsFinalProjC302",
  },
];
const archive = "https://github.com/Sugee0/Cedric-Portfolio/tree/main/";
const coursework = {
  Midterms: [
    ["Data cleaning and modeling", "Midterm Task/Midterm Task 1"],
    ["Bike sales pivot tables", "Midterm Task/Midterm Task 2"],
    ["Normalizing student data", "Midterm Task/Midterm Task 3"],
  ],
  Finals: [
    ["Data preparation with SQL", "Final Task/Finals Task 01"],
    ["Data analytics and SQL essay", "Final Task/Final Task 1"],
    ["Exploring airline data in Power BI", "Final Task/Final Task 2"],
    ["Time intelligence in Power BI", "Final Task/Final Task 3"],
    ["Designing interactive reports", "Final Task/Final Task 4"],
    ["E-commerce sales dashboard screenshot", "Final Task/Final Project"],
  ],
};

const email = "cedricdelacruz00@gmail.com";
const container = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header id="top" tabIndex={-1} className="border-b border-border">
        <div className={container + " flex flex-col items-start gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"}>
          <a href="#top" className="inline-flex min-h-11 items-center font-semibold">Cedric<span className="text-accent">.</span></a>
          <nav aria-label="Main navigation" className="grid w-full grid-cols-3 gap-1 text-sm text-muted sm:flex sm:w-auto sm:gap-2">
            {[["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => (
              <a key={label} href={href} className="inline-flex min-h-11 items-center justify-center border border-border px-2 hover:text-foreground sm:border-transparent sm:px-4">{label}</a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1} className={container}>
        <section aria-label="Introduction" className="hero grid grid-cols-1 items-center gap-6 py-8 sm:py-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8 lg:py-20">
          <div className="min-w-0">
            <p className="hero-role mb-3 font-mono text-sm sm:mb-5">Computer Science student &amp; creative developer</p>
            <h1 className="hero-name">Cedric Joseph<br /><span className="surname">Dela Cruz</span></h1>
            <p className="mt-4 max-w-md text-base sm:mt-6 sm:text-lg">
              I build practical software and explore data through code and visual design. My work includes a Python library catalog and a collaborative SQL and Power BI sales dashboard.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-4">
              <a href="#work" className="hero-action inline-flex min-h-12 items-center justify-center gap-4 px-5 font-bold hover:underline">View my work <span aria-hidden="true">↗</span></a>
              <a href={`mailto:${email}`} className="inline-flex min-h-12 items-center justify-center border border-current px-5 hover:underline">Email me</a>
            </div>
          </div>
          <div className="portrait-stage">
            <div className="portrait-frame">
              <Image src="/cedric.webp" width={600} height={600} unoptimized loading="eager" alt="Portrait of Cedric Joseph Dela Cruz" />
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
            {[
              ["Web development", "HTML, CSS, JavaScript"],
              ["Programming", "Python"],
              ["Data analytics", "SQL, Excel, Power BI"],
            ].map(([category, tools]) => (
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
            <p>I’m studying for a BS in Computer Science at City College of Angeles. What I enjoy most about coding is figuring out how to turn an idea into something someone can use.</p>
            <p>Outside the classroom, I draw by hand and make digital art.</p>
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
            <a href="https://github.com/Sugee0" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">GitHub profile</a>
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className={container + " flex flex-wrap items-center justify-between gap-x-6 py-4 text-sm text-muted"}>
          <p>© Cedric Joseph Dela Cruz</p>
          <a href="#top" className="inline-flex min-h-11 items-center underline underline-offset-4">Back to top</a>
        </div>
      </footer>
    </>
  );
}
