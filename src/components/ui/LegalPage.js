import PageHero from "@/components/ui/PageHero";
import { LEGAL_UPDATED } from "@/data/site";

// Renders a document from src/data/legal.js. A string is a paragraph, an array is a bullet list.
export default function LegalPage({ doc, crumb }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={doc.title} text={doc.intro} crumbs={[{ label: crumb }]} />
      <section className="section">
        <div className="container legal">
          <p className="legal__meta">Last updated: {LEGAL_UPDATED}</p>
          <nav aria-label="On this page" className="legal__toc">
            {doc.sections.map((s) => <a key={s.id} href={"#" + s.id} className="chip">{s.h}</a>)}
          </nav>
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={s.id + "-h"}>
              <h2 id={s.id + "-h"}>{s.h}</h2>
              {s.body.map((b, i) => Array.isArray(b)
                ? <ul key={i}>{b.map((li) => <li key={li}>{li}</li>)}</ul>
                : <p key={i}>{b}</p>)}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
