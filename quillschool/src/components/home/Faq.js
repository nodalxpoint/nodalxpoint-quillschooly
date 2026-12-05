import Link from "next/link";
import { FAQS } from "@/data/site";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";

export default function Faq({ items = FAQS, heading = true, more = true, soft = false }) {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section id="faq" className={"section" + (soft ? " section--soft" : "")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container">
        {heading && <SectionHead center eyebrow="FAQs" title="Frequently asked questions" />}
        <div className="faq">
          {items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          {more && <p className="faq__more"><Link href="/resources/faqs" className="link">See all FAQs <Icon name="arrow" size={16} /></Link></p>}
        </div>
      </div>
    </section>
  );
}
