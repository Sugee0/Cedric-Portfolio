import { archive, coursework } from "../content/portfolio";

export default function AcademicWork() {
  return (
    <section aria-labelledby="academic" className="block-section">
      <h2 id="academic" className="text-2xl font-semibold md:text-3xl">
        Academic work
      </h2>
      <details className="mt-5 border border-border bg-surface px-3 sm:px-5">
        <summary className="min-h-11 cursor-pointer py-4 font-semibold">
          Browse coursework
        </summary>
        <div className="grid gap-6 border-t border-border py-5 md:grid-cols-2">
          {Object.entries(coursework).map(([term, assignments]) => (
            <div key={term}>
              <h3 className="mb-2 text-xl font-semibold">{term}</h3>
              <ul className="divide-y divide-border">
                {assignments.map(([title, path]) => (
                  <li key={path}>
                    <a
                      href={archive + encodeURI(path)}
                      className="flex min-h-11 items-center py-2 text-accent underline underline-offset-4"
                    >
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
  );
}
