import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { WhatsAppMock } from "@/components/ui/Mocks";

const POINTS = [
  "Absence alert the moment a child is marked absent",
  "Fee reminders and school notices on WhatsApp",
  "Free absence alerts on Premium and Pro",
  "5 or 12 messages per student every month, renewed monthly",
];

export default function WhatsAppSection() {
  return (
    <section id="communication" className="section section--soft">
      <div className="container split">
        <div>
          <p className="eyebrow">Parent communication</p>
          <h2 data-reveal style={{ fontSize: "clamp(1.8rem,3.4vw,2.7rem)" }}>Parents hear from you the moment it matters</h2>
          <p className="lead" style={{ marginTop: ".9rem" }}>QuillSchool sends notifications on WhatsApp, where parents already are, and uses SMS where needed.</p>
          <ul className="ticks">{POINTS.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}</ul>
          <div className="split__cta">
            <Link href="/pricing" className="btn btn--solid">Compare plans</Link>
            <Link href="/features#communication" className="btn btn--line">How credits work</Link>
          </div>
        </div>
        <div data-reveal><WhatsAppMock /><p className="mock-note">Illustrative messages</p></div>
      </div>
    </section>
  );
}
