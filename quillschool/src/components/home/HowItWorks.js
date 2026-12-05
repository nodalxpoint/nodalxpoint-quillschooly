import { STEPS } from "@/data/site";
import SectionHead from "@/components/ui/SectionHead";

export default function HowItWorks() {
  return (
    <section id="how" className="section">
      <div className="container">
        <SectionHead eyebrow="How it works" title="Your school online in three steps" />
        <div className="grid g3 steps">
          {STEPS.map((s, i) => <div key={s.t} className="step" data-reveal data-delay={i * 0.1}><span className="step__n">{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></div>)}
        </div>
      </div>
    </section>
  );
}
