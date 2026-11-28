const work = "https://github.com/Sugee0/Library-Management";
const contact = "mailto:cedricdelacruz00@gmail.com";
const container = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Home() {
  return (
    <>
      <header id="top" className="border-b border-border">
        <div className={container + " flex flex-wrap items-center justify-between gap-x-4 py-3"}>
          <a href="#top" className="inline-flex min-h-11 items-center font-semibold">Cedric<span className="text-accent">.</span></a>
          <nav aria-label="Main navigation" className="flex text-sm text-muted">
            {[["Work", work], ["About", "#about"], ["Contact", contact]].map(([label, href]) => (
              <a key={label} href={href} className="inline-flex min-h-11 items-center px-2 hover:text-foreground sm:px-4">{label}</a>
            ))}
          </nav>
        </div>
      </header>
      <main className={container + " grid items-center gap-10 py-16 md:grid-cols-[3fr_2fr] md:py-24"}>
        <div>
          <p className="mb-4 font-mono text-sm text-accent">Aspiring developer &amp; traditional artist</p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">Cedric Joseph<br />Dela Cruz</h1>
          <p id="about" tabIndex={-1} className="mt-6 max-w-md text-lg text-muted">
            I study Computer Science at City College of Angeles. I enjoy drawing and turning ideas into working software, like my library management project.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={work} className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 font-semibold text-background hover:underline">View my project</a>
            <a href={contact} className="inline-flex min-h-11 items-center rounded-lg border border-muted px-5 hover:underline">Email me</a>
          </div>
        </div>
        <picture>
          <img src="/cedric.webp" width="600" height="600" alt="Portrait of Cedric Joseph Dela Cruz" className="aspect-square w-full max-w-sm rounded-xl bg-surface object-contain" />
        </picture>
      </main>
    </>
  );
}
