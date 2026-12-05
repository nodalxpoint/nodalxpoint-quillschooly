import Link from "next/link";
import { MODULES } from "@/data/site";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";

export default function Modules() {
  return (
    <section id="modules" className="section section--soft">
      <div className="container">
        <SectionHead eyebrow="Complete ERP ecosystem" title="Everything your school needs. Connected in one system." text="Fifteen modules, one source of truth, from admission to examination results.">
          <Link href="/features" className="btn btn--line">Explore all features <Icon name="arrow" size={16} /></Link>
        </SectionHead>
        <div className="mods">
          {MODULES.map((m, i) => (
            <Link key={m.name} href={"/features#" + m.sec} className="mod" data-reveal data-delay={(i % 5) * 0.05}>
              <span className="ico ico--sm"><Icon name={m.icon} size={20} /></span><b>{m.name}</b><small>{m.d}</small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
