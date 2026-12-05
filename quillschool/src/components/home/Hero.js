import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Underline } from "@/components/svg/Illustrations";
import { DashboardMock } from "@/components/ui/Mocks";
import { SITE } from "@/data/site";

const MINI = [
  ["bolt", "Save time", "Less manual admin work"],
  ["whatsapp", "Stay connected", "WhatsApp alerts to parents"],
  ["chart", "See everything", "Live dashboard and reports"],
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="pill"><Icon name="cap" size={18} /> All-in-one School ERP</span>
          <h1>Manage your school <em>smarter, together<Underline /></em></h1>
          <p className="lead">{SITE.description}</p>
          <ul className="mini">{MINI.map(([ic, t, d]) => <li key={t}><Icon name={ic} size={26} /><span><b>{t}</b><small>{d}</small></span></li>)}</ul>
          <div className="hero__cta">
            <Link href="/contact" className="btn btn--solid btn--lg">Book a Free Demo <Icon name="arrow" size={16} /></Link>
            <Link href="/features" className="btn btn--line btn--lg"><Icon name="play" size={20} /> See How It Works</Link>
          </div>
          <p className="hero__note">All 15 modules in every plan. From ₹6 per student per month.</p>
        </div>
        <div className="hmock">
          <div className="laptop"><DashboardMock compact /></div>
          <div className="laptop__base" aria-hidden="true" />
          <div className="phone"><WhatsAppPhone /></div>
          <div className="float-tag" aria-hidden="true"><span className="ico"><Icon name="check" size={18} /></span><span><b>Attendance saved</b><small>Class 8-A · 28 present</small></span></div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppPhone() {
  return (
    <div role="img" aria-label="Illustration: a parent receives a WhatsApp absence alert">
      <div className="wa__top" aria-hidden="true"><i><Icon name="sparkle" size={13} /></i><span><b>Your School</b><small>via QuillSchool</small></span></div>
      <div aria-hidden="true">
        <p className="wa__msg"><b>Absence alert</b>Aarav Sharma (8-A) was marked absent today.<small>9:42 am</small></p>
        <p className="wa__msg"><b>Notice</b>PTM on Saturday at 10 am.<small>1:30 pm</small></p>
      </div>
    </div>
  );
}
