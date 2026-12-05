import { WHY } from "@/data/site";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";

export default function WhyUs({ soft = false }) {
  return (
    <section className={"section " + (soft ? "section--soft" : "section--navy on-dark")}>
      <div className="container">
        <SectionHead eyebrow="Why choose us" title="Why schools choose QuillSchool" text="Eight reasons administrators prefer one connected platform." />
        <div className="grid g4">
          {WHY.map(([t, d], i) => (
            <article key={t} className={"card " + (soft ? "" : "card--dark")} data-reveal data-delay={(i % 4) * 0.06}>
              <span className="card__num">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
