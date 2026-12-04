import Link from "next/link";
import { SITE, FOOT, tel, waLink } from "@/data/site";
import { Logo, NxWordmark } from "@/components/svg/Illustrations";
import Icon from "@/components/ui/Icon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div>
          <Link href="/" className="brand" aria-label="QuillSchool home"><Logo size={40} /><span className="brand__txt"><b>QuillSchool</b><small>School ERP</small></span></Link>
          <p className="footer__about">{SITE.tagline} Students, faculty, attendance, exams, fees and communication for Indian schools. </p>
          <a href={SITE.companyUrl} target="_blank" rel="noopener" className="footer__by"><small>A product of</small><NxWordmark size="1.25rem" /></a>
        </div>
        {FOOT.map((col) => (
          <div key={col.h}>
            <h4>{col.h}</h4>
            <ul>{col.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </div>
        ))}
        <div>
          <h4>Contact</h4>
          <ul className="footer__contact">
            <li><Icon name="phone" size={16} /><a href={tel}>{SITE.phone}</a></li>
            <li><Icon name="whatsapp" size={16} /><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            <li><Icon name="mail" size={16} /><a href={"mailto:" + SITE.email}>{SITE.email}</a></li>
            <li><Icon name="login" size={16} /><a href={SITE.loginUrl}>School ERP login</a></li>
            <li><Icon name="globe" size={16} /><a href={SITE.companyUrl} target="_blank" rel="noopener">nodalxpoint.com</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} QuillSchool. A product of {SITE.company}.</span>
        <span className="footer__legal"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link><span>Prices exclude 18% GST.</span></span>
      </div>
    </footer>
  );
}
