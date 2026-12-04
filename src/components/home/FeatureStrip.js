import Link from "next/link";
import { STRIP } from "@/data/site";
import Icon from "@/components/ui/Icon";

export default function FeatureStrip() {
  return (
    <section className="strip" aria-label="Key areas">
      <div className="container"><div className="strip__row">
        {STRIP.map((s, i) => (
          <Link key={s.label} href={s.href} className="strip__item" data-reveal data-delay={i * 0.05}>
            <span className="ico"><Icon name={s.icon} size={24} /></span>{s.label}
          </Link>
        ))}
      </div></div>
    </section>
  );
}
