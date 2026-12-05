import { STATS } from "@/data/site";

export default function Stats() {
  return (
    <section className="stats" aria-label="QuillSchool in numbers">
      <div className="container stats__row">
        {STATS.map((s) => <div key={s.label} data-reveal><b>{s.pre}<span data-count={s.n}>{s.n}</span>{s.suf}</b><small>{s.label}</small></div>)}
      </div>
    </section>
  );
}
