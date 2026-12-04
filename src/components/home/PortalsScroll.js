"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ROLES } from "@/data/site";
import Icon from "@/components/ui/Icon";

// Desktop: section pins and panels advance with scroll (names are also clickable).
// Mobile / reduced motion: panels stack normally.
// IMPORTANT: GSAP pinning moves the pinned node into a "pin-spacer" div. Never pin a node whose parent
// React owns directly, or React throws "Failed to execute 'removeChild'" when the page unmounts.
// So React owns the outer wrapper div (root) and GSAP pins only the inner <section>. See CLAUDE.md "Known issues".
export default function PortalsScroll() {
  const root = useRef(null);
  const st = useRef(null);
  const [active, setActive] = useState(0);
  const n = ROLES.length;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
      st.current = ScrollTrigger.create({
        trigger: root.current.firstElementChild, pin: root.current.firstElementChild, start: "top top", end: "+=" + n * 60 + "%", anticipatePin: 1,
        onUpdate: (self) => setActive(Math.min(n - 1, Math.floor(self.progress * n))),
      });
      return () => { st.current?.kill(); st.current = null; };
    });
    return () => mm.revert();
  }, [n]);

  const go = (i) => {
    setActive(i);
    const t = st.current;
    if (t) window.scrollTo({ top: t.start + ((i + 0.5) / n) * (t.end - t.start), behavior: "smooth" });
  };

  return (
    <div ref={root} className="ps-wrap">
    <section id="roles" className="ps on-dark" aria-labelledby="roles-h">
      <div className="container ps__grid">
        <div>
          <p className="eyebrow">Role-based access</p>
          <h2 id="roles-h">The right access for the right people</h2>
          <p className="ps__lead">Every team gets the tools it needs, without unnecessary complexity.</p>
          <div className="ps__names">
            <span className="ps__bar" style={{ height: `calc(${((active + 1) / n) * 100}% - 1rem)` }} aria-hidden="true" />
            {ROLES.map((r, i) => (
              <button key={r.slug} type="button" className={i === active ? "on" : ""} aria-pressed={i === active} onClick={() => go(i)}>
                <span className="num">0{i + 1}</span><span className="nm">{r.name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="ps__stack">
          {ROLES.map((r, i) => (
            <article key={r.slug} className={"ps__panel" + (i === active ? " is-on" : "")}>
              <div className="ps__head"><span className="ico"><Icon name={r.icon} size={26} /></span><div><h3>{r.name}</h3><small>{r.who} · {r.tag}</small></div></div>
              <p>{r.text}</p>
              <ul className="ticks">{r.points.map((pt) => <li key={pt}><Icon name="check" size={16} />{pt}</li>)}</ul>
              <div className="ps__mock" aria-label="Sample data">
                <div className="ps__chips">{r.stats.map(([v, l]) => <div key={l}><b>{v}</b><small>{l}</small></div>)}</div>
                {r.rows.map((row) => <div className="ps__row" key={row}><i aria-hidden="true" />{row}</div>)}
              </div>
              <Link href={"/solutions/" + r.slug} className="link" tabIndex={i === active ? 0 : -1}>Explore {r.name} <Icon name="arrow" size={16} /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}
