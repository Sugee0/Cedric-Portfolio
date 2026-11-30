import { archive, coursework } from "../content/portfolio";

export default function AcademicWork() {
  return (
    <section aria-labelledby="academic" className="border-t border-border py-10 sm:py-14 lg:py-20">
      <p className="editorial-kicker">04 / Coursework</p>
      <div className="work-heading">
        <h2 id="academic">Academic work</h2>
        <p className="section-note">Coursework in data preparation, SQL and business intelligence.</p>
      </div>
      <div className="academic-grid mt-8">
        {Object.entries(coursework).map(([term, assignments]) => (
          <section key={term} aria-label={term} className="academic-panel">
            <div className="academic-panel-heading">
              <h3>{term}</h3>
              <span className="academic-count">{assignments.length} tasks</span>
            </div>
            <ul className="academic-list">
              {assignments.map(([title, path], index) => (
                <li key={path}>
                  <a href={archive + encodeURI(path)} className="academic-link">
                    <span className="academic-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <span className="academic-title">{title}</span>
                    <span className="academic-arrow" aria-hidden="true">↗</span>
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
