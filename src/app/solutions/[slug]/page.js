import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { AccessMatrix, WhatsAppMock, AppFrame, MockTable } from "@/components/ui/Mocks";
import Cta from "@/components/home/Cta";
import Screenshot from "@/components/ui/Screenshot";
import { ROLES, MOCK } from "@/data/site";

const find = (slug) => ROLES.find((r) => r.slug === slug);
export const dynamicParams = false;
export function generateStaticParams() { return ROLES.map((r) => ({ slug: r.slug })); }

export async function generateMetadata({ params }) {
  const r = find((await params).slug);
  if (!r) return {};
  // seoTitle (optional in ROLES) keeps long titles under ~60 chars; short descriptions get the product name added.
  const description = r.text.length < 120 ? r.text + " Part of QuillSchool school ERP." : r.text;
  return pageMeta({ title: r.seoTitle || r.name + " | " + r.h1, description, path: "/solutions/" + r.slug });
}

// Visual for each role, built from the shared mocks.
function RoleVisual({ slug }) {
  switch (slug) {
    case "accountant":
      return <AppFrame active="Fees" title="Collect Fees · Class 8 · Section A"><div style={{ overflowX: "auto" }}><MockTable data={MOCK.fees} num /></div><div className="mactions">{MOCK.feeActions.map((a) => <span key={a}>{a}</span>)}</div></AppFrame>;
    case "exam-controller":
      return <AppFrame active="Exams" title="Exam Marks · Term 1 · Class 8-A"><MockTable data={MOCK.marks} num /></AppFrame>;
    case "teachers":
      return <AppFrame active="Attendance" title="Attendance · Class 8 · Section A"><MockTable data={MOCK.attendance} /></AppFrame>;
    case "parents":
      return <WhatsAppMock />;
    default:
      return null; // super-admin, school-admin: real screenshot, see below
  }
}

export default async function RolePage({ params }) {
  const { slug } = await params;
  const r = find(slug);
  if (!r) notFound();
  const adminRole = ["super-admin", "school-admin", "accountant", "exam-controller"].includes(slug);
  return (
    <>
      <PageHero eyebrow={r.name + " · " + r.who} title={r.h1} text={r.text} crumbs={[{ label: "Solutions", href: "/solutions" }, { label: r.name }]}>
        <Link href="/contact" className="btn btn--solid btn--lg">Book a Free Demo <Icon name="arrow" size={16} /></Link>
        <Link href="/pricing" className="btn btn--line btn--lg">See pricing</Link>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">{r.tag}</p>
            <h2 data-reveal style={{ fontSize: "clamp(1.7rem,3vw,2.4rem)" }}>What {r.name === "Parents" || r.name === "Teachers" ? r.name.toLowerCase() : "the " + r.name} can do</h2>
            <ul className="ticks">{r.points.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}</ul>
          </div>
          {["super-admin", "school-admin"].includes(slug)
            ? <Screenshot id="dashboard" />
            : <div data-reveal><RoleVisual slug={slug} /><p className="mock-note">Illustrative screen with sample data.</p></div>}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="In detail" title={"Built for " + (["teachers", "parents"].includes(slug) ? "" : "the ") + r.who.toLowerCase()} />
          <div className={"grid " + (r.cards.length === 4 ? "g2" : "g3")}>
            {r.cards.map((c, i) => (
              <article key={c.t} className="card" data-reveal data-delay={(i % 3) * 0.06}>
                <h3 style={{ marginTop: 0 }}>{c.t}</h3>
                <ul className="ticks">{c.p.map((x) => <li key={x}><Icon name="check" size={15} />{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {adminRole && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Role-based access" title="Access matched to responsibility" />
            <AccessMatrix />
          </div>
        </section>
      )}

      <section className={"section" + (adminRole ? " section--soft" : "")}>
        <div className="container">
          <SectionHead eyebrow="Other roles" title="QuillSchool for the rest of your team" />
          <div className="mfilters" style={{ gap: ".6rem" }}>
            {ROLES.filter((x) => x.slug !== slug).map((x) => (
              <Link key={x.slug} href={"/solutions/" + x.slug} className="btn btn--line"><Icon name={x.icon} size={18} />{x.name}</Link>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
