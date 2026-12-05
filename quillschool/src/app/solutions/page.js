import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { AccessMatrix } from "@/components/ui/Mocks";
import Cta from "@/components/home/Cta";
import { ROLES } from "@/data/site";

export const metadata = pageMeta({
  title: "School ERP Solutions by Role",
  description: "QuillSchool gives every role the right access: Super Admin, School Admin, Accountant and Exam Controller, plus tools for teachers and WhatsApp updates for parents.",
  path: "/solutions",
});

export default function Solutions() {
  return (
    <>
      <PageHero eyebrow="Solutions" title="The right access. For the right people." text="Every team gets the tools it needs, without unnecessary complexity." crumbs={[{ label: "Solutions" }]} />
      <section className="section">
        <div className="container grid g3">
          {ROLES.map((r, i) => (
            <Link key={r.slug} href={"/solutions/" + r.slug} className="card" data-reveal data-delay={(i % 3) * 0.08}>
              <span className="ico"><Icon name={r.icon} size={24} /></span>
              <h3>{r.name}</h3>
              <p style={{ fontSize: ".85rem", fontWeight: 600, color: "var(--blue)", marginBottom: ".4rem" }}>{r.who}</p>
              <p>{r.text}</p>
              <span className="link" style={{ marginTop: "1.2rem" }}>Explore <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="Access matrix" title="Who can access what" text="Super Admin and School Admin have full access. The Accountant and Exam Controller see only their own module." />
          <AccessMatrix />
        </div>
      </section>
      <Cta />
    </>
  );
}
