import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { SITE, tel } from "@/data/site";

export default function Cta({ title = "Transform the way your school operates.", text = "Bring administration, academics, examinations, attendance, fee management and communication together with QuillSchool." }) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta on-dark" data-reveal>
          <div style={{ position: "relative", zIndex: 1 }}>
            <p className="eyebrow">Smarter school management starts here</p>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta__act">
            <Link href="/contact" className="btn btn--white btn--lg">Book a Free Demo <Icon name="arrow" size={16} /></Link>
            <a href={tel} className="btn btn--ghost btn--lg"><Icon name="phone" size={18} /> Call {SITE.phone}</a>
            <small>Or log in at <a href={SITE.loginUrl} style={{ textDecoration: "underline" }}>quillschool.com/login</a></small>
          </div>
        </div>
      </div>
    </section>
  );
}
