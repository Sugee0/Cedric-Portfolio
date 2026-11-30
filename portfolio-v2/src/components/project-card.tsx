import Image from "next/image";
import type { Project } from "../content/portfolio";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article data-studio-surface="tilt" className="project-card editorial-reveal flex min-w-0 flex-col gap-5 pt-6">
      <a href={project.image} aria-label={`Open full-size screenshot of ${project.title}`} className={`project-preview ${project.previewClass} relative block overflow-hidden border border-border focus-visible:-outline-offset-4`}>
        <span aria-hidden="true" className="preview-window"><i/><i/><i/><span>PROJECT PREVIEW</span></span>
        <Image src={project.image} alt={project.alt} fill unoptimized className="object-contain" />
        <span aria-hidden="true" className="absolute bottom-2 right-2 rounded bg-background px-2 py-1 text-xs text-foreground">Full size ↗</span>
      </a>
      <div className="flex grow flex-col items-start gap-3 min-w-0 py-2">
        <p className="project-meta font-mono text-xs font-semibold uppercase tracking-wider text-accent"><span className="project-number">{String(index + 1).padStart(2, "0")}</span><span>{project.stack}</span></p>
        <h3 className="text-balance text-xl sm:text-2xl font-semibold leading-tight tracking-tight">{project.title}</h3>
        <p className="text-muted">{project.description}</p>
        <details className="w-full border-t border-border pt-2">
          <summary className="case-summary min-h-11 cursor-pointer py-3 font-semibold text-accent">Read case study</summary>
          <dl className="space-y-3 pb-3 text-sm">
            {project.study.map(([label, detail]) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-1 text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
        </details>
        <a href={project.url} className="source-link mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline underline-offset-4">
          View source <span className="action-arrow" aria-hidden="true">↗</span><span className="sr-only"> for {project.title}</span>
        </a>
      </div>
    </article>
  );
}
