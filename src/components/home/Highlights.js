import Link from "next/link";
import { HIGHLIGHTS } from "@/data/site";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import Screenshot from "@/components/ui/Screenshot";

export default function Highlights() {
  return (
    <section id="features" className="section">
      <div className="container">
        <SectionHead eyebrow="Features" title="Built for the work your school does every day" text="The tasks that take the most time in the office and the classroom, made simple." />
        <div className="grid g3">
          {HIGHLIGHTS.map((f, i) => (
            <Link key={f.title} href={f.href} className="card" data-reveal data-delay={(i % 3) * 0.08}>
              <span className="ico"><Icon name={f.icon} size={24} /></span>
              <h3>{f.title}</h3><p>{f.text}</p><span className="chip">{f.tag}</span>
            </Link>
          ))}
        </div>
        <div className="shot-block">
          <SectionHead center eyebrow="The real product" title="This is QuillSchool" text="The admin dashboard your office sees every morning: students, faculty, notices, attendance and one-click shortcuts." />
          <Screenshot id="dashboard" />
        </div>
      </div>
    </section>
  );
}
