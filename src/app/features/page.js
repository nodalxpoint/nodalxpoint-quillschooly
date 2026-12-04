import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Icon from "@/components/ui/Icon";
import { FeatureVisual } from "@/components/ui/Mocks";
import Screenshot from "@/components/ui/Screenshot";
import Cta from "@/components/home/Cta";
import { FEATURE_SECTIONS, MODULES } from "@/data/site";

export const metadata = pageMeta({
  title: "Features | 15 School ERP Modules",
  description: "Explore QuillSchool's 15 school ERP modules: students, UDISE+, faculty, attendance, timetable, exams, fees, reports, notices, WhatsApp alerts and role access.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero eyebrow="Features" title="Fifteen modules. One source of truth." text="From admission to examination results, every part of running your school is connected in QuillSchool." crumbs={[{ label: "Features" }]}>
        <Link href="/contact" className="btn btn--solid btn--lg">Book a Free Demo <Icon name="arrow" size={16} /></Link>
        <Link href="/pricing" className="btn btn--line btn--lg">See pricing</Link>
      </PageHero>

      <nav className="section--tight" aria-label="Feature sections">
        <div className="container">
          <div className="mfilters" style={{ justifyContent: "center", gap: ".5rem" }}>
            {FEATURE_SECTIONS.map((s) => <a key={s.id} href={"#" + s.id} className="chip" style={{ padding: ".45rem 1rem", fontSize: ".88rem" }}>{s.eyebrow}</a>)}
          </div>
          <p className="mock-note" style={{ marginTop: "1rem" }}>Modules: {MODULES.map((m) => m.name).join(" · ")}</p>
        </div>
      </nav>

      {FEATURE_SECTIONS.map((s, i) => {
        const dark = s.dark;
        const cls = "section" + (dark ? " section--navy on-dark" : i % 2 ? " section--soft" : "");
        return (
          <section key={s.id} id={s.id} className={cls} aria-labelledby={s.id + "-h"}>
            <div className="container">
              <div className="shead">
                <p className="eyebrow">{s.eyebrow}</p>
                <h2 id={s.id + "-h"} data-reveal>{s.title}</h2>
                <p className="lead">{s.lead}</p>
              </div>
              {s.mock === "dashboard" ? <Screenshot id="dashboard" /> : <FeatureVisual kind={s.mock} />}
              <div className={"grid " + (s.cards.length === 4 ? "g4" : s.cards.length === 6 ? "g3" : "g3")} style={{ marginTop: "1.6rem" }}>
                {s.cards.map((c, j) => (
                  <article key={c.t} className={"card " + (dark ? "card--dark" : "")} data-reveal data-delay={(j % 3) * 0.06}>
                    <h3 style={{ marginTop: 0 }}>{c.t}</h3>
                    <ul className="ticks">{c.p.map((x) => <li key={x}><Icon name="check" size={15} />{x}</li>)}</ul>
                  </article>
                ))}
              </div>
              {!["access", "whatsapp", "dashboard"].includes(s.mock) && <p className="mock-note">Screens are illustrative, with sample data.</p>}
            </div>
          </section>
        );
      })}

      <Cta />
    </>
  );
}
