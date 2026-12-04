import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";
import WhyUs from "@/components/home/WhyUs";
import Screenshot from "@/components/ui/Screenshot";
import { NxWordmark } from "@/components/svg/Illustrations";
import Cta from "@/components/home/Cta";
import { SITE, ABOUT, MODULES } from "@/data/site";

export const metadata = pageMeta({
  title: "About QuillSchool | A NodalXpoint Product",
  description: "QuillSchool is a school ERP for Indian schools, built by NodalXpoint Private Limited. 15 modules, WhatsApp alerts and per-student pricing from ₹6.",
  path: "/about",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About QuillSchool",
  url: SITE.url + "/about",
  description: ABOUT.summary,
  about: { "@id": SITE.url + "/#software" },
  publisher: { "@id": SITE.companyUrl + "/#organization" },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="About us" title="QuillSchool, by NodalXpoint" text={SITE.tagline} crumbs={[{ label: "About us" }]}>
        <Link href="/contact" className="btn btn--solid btn--lg">Book a Free Demo <Icon name="arrow" size={16} /></Link>
        <a href={SITE.companyUrl} className="btn btn--line btn--lg" target="_blank" rel="noopener">Visit nodalxpoint.com</a>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">What is QuillSchool?</p>
            <h2 data-reveal style={{ fontSize: "clamp(1.7rem,3vw,2.4rem)" }}>One platform for running a school</h2>
            <p className="lead" style={{ marginTop: "1rem" }}>{ABOUT.summary}</p>
            <h3 style={{ marginTop: "1.8rem" }}>Who makes QuillSchool?</h3>
            <p>{ABOUT.company} Learn more about the company at <a className="link" href={SITE.companyUrl} target="_blank" rel="noopener">nodalxpoint.com</a>.</p>
          </div>
          <dl className="facts" data-reveal>
            <div className="facts__brand"><dt className="sr">Company</dt><dd><NxWordmark size="1.9rem" /><small>IT solutions · nodalxpoint.com</small></dd></div>
            {ABOUT.facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="The product" title="15 modules, included in every plan" />
          <div style={{ marginBottom: "2.5rem" }}><Screenshot id="dashboard" /></div>
          <ul className="ticks ticks--cols">
            {MODULES.map((m) => <li key={m.name}><Icon name="check" size={18} /><span><b>{m.name}</b>: {m.d}</span></li>)}
          </ul>
          <p className="faq__more"><Link href="/features" className="link">See every feature <Icon name="arrow" size={16} /></Link></p>
        </div>
      </section>

      <WhyUs />
      <Cta />
    </>
  );
}
