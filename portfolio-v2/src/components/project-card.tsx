import Image from "next/image";
import type { Project } from "../content/portfolio";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article data-studio-surface="tilt" className="project-card">
      <a href={project.image} aria-label={`Open full-size screenshot of ${project.title}`} className={`project-preview ${project.previewClass}`}>
        <span className="screenshot-sheet">
          <span className="print-pin" aria-hidden="true" />
          <span aria-hidden="true" className="preview-window"><i /><i /><i /></span>
          <span className="screenshot-image"><Image src={project.image} alt={project.alt} fill unoptimized className="object-contain" /></span>
        </span>
        <span aria-hidden="true" className="enlarge-mark">+</span>
      </a>
      <div className="project-copy">
        <p className="project-meta">{project.stack}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <details>
          <summary className="case-summary">Read case study</summary>
          <dl>
            {project.study.map(([label, detail]) => (
              <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </details>
        <a href={project.url} className="text-link source-link">View source<span className="sr-only"> for {project.title}</span></a>
      </div>
    </article>
  );
}
