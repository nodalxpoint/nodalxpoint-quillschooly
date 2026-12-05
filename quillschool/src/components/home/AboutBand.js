import Link from "next/link";
import { SITE, ABOUT } from "@/data/site";
import Icon from "@/components/ui/Icon";
import { NxWordmark } from "@/components/svg/Illustrations";

// Home: who builds QuillSchool (NodalXpoint).
export default function AboutBand() {
  return (
    <section className="section section--soft" aria-labelledby="about-band">
      <div className="container split">
        <div>
          <p className="eyebrow">About us</p>
          <h2 id="about-band" data-reveal style={{ fontSize: "clamp(1.7rem,3vw,2.4rem)" }}>A product of {SITE.company}</h2>
          <p className="lead" style={{ marginTop: "1rem" }}>{ABOUT.company}</p>
          <div className="split__cta">
            <Link href="/about" className="btn btn--solid">About QuillSchool <Icon name="arrow" size={16} /></Link>
            <a href={SITE.companyUrl} className="btn btn--line" target="_blank" rel="noopener">nodalxpoint.com</a>
          </div>
        </div>
        <dl className="facts" data-reveal>
          <div className="facts__brand"><dt className="sr">Company</dt><dd><NxWordmark size="1.9rem" /><small>IT solutions · nodalxpoint.com</small></dd></div>
          {ABOUT.facts.slice(0, 5).map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
