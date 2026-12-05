import { FEATURES } from "@/data/site";
import Icon from "@/components/ui/Icon";

export default function Features() {
  return (
    <section id="features" className="section section--mint">
      <div className="container">
        <p className="eyebrow">Features</p>
        <h2 data-reveal>School ERP me jo chahiye, sab ek jagah</h2>
        <div className="features">
          {FEATURES.map((f, i) => (
            <article key={f.title} className="feature" data-reveal data-delay={(i % 3) * 0.1}>
              <span className={"ico i" + i}><Icon name={f.icon} size={24} /></span>
              <h3>{f.title}</h3><p>{f.text}</p><span className="chip">{f.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
