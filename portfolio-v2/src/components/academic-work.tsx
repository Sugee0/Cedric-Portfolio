import { archive, coursework } from "../content/portfolio";

export default function AcademicWork() {
  return (
    <section aria-labelledby="academic" className="section-block">
      <div className="work-heading">
        <h2 id="academic">Academic <em>work.</em></h2>
        <p className="section-note">Coursework in data preparation, SQL and business intelligence.</p>
      </div>
      <div className="academic-grid">
        {Object.entries(coursework).map(([term, assignments]) => (
          <section key={term} aria-label={term} className="academic-panel">
            <div className="academic-panel-heading">
              <h3>{term}</h3>
              <span className="academic-count">{assignments.length} tasks</span>
            </div>
            <ul className="academic-list">
              {assignments.map(([title, path]) => (
                <li key={path}>
                  <a href={archive + encodeURI(path)} className="academic-link">
                    <span className="academic-title">{title}</span>
                    <span className="academic-mark" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
