import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import WhyUs from "@/components/home/WhyUs";
import Cta from "@/components/home/Cta";
import { ONBOARD } from "@/data/site";

export const metadata = pageMeta({
  title: "How It Works | From Demo to Go-Live",
  description: "How schools get started with QuillSchool: book a demo, choose a plan, configure your school, add data and roles, and go live.",
  path: "/resources/how-it-works",
});

export default function HowPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title="From demo to go-live in five steps" text="Getting started is simple, and we are with you at every step." crumbs={[{ label: "Resources" }, { label: "How it works" }]} />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Onboarding" title="How schools get started" />
          <ol className="timeline">
            {ONBOARD.map((s, i) => <li key={s.t} data-reveal><span className="step__n">{i + 1}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></li>)}
          </ol>
        </div>
      </section>
      <WhyUs />
      <Cta />
    </>
  );
}
