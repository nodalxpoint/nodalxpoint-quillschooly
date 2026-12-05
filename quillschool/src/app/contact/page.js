import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import Icon from "@/components/ui/Icon";
import { SITE, tel, waLink } from "@/data/site";

export const metadata = pageMeta({
  title: "Book a Free Demo",
  description: "Book a free demo of QuillSchool school ERP by NodalXpoint. Call or WhatsApp +91 84308 64255, or email lesani@nodalxpoint.com.",
  path: "/contact",
});

const LINKS = [
  { icon: "phone", k: "Phone", v: SITE.phone, href: tel },
  { icon: "whatsapp", k: "WhatsApp", v: "Chat with us", href: waLink(), ext: true },
  { icon: "mail", k: "Email", v: SITE.email, href: "mailto:" + SITE.email },
  { icon: "login", k: "School ERP login", v: "quillschool.com/login", href: SITE.loginUrl },
  { icon: "globe", k: "Website", v: "nodalxpoint.com", href: SITE.companyUrl, ext: true },
];

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="See QuillSchool working for your school" text="Fill in the form, or call or WhatsApp us directly. We will show you QuillSchool with your school's classes, fees and exams in mind." crumbs={[{ label: "Contact" }]} />
      <section className="section">
        <div className="container contact">
          <ContactForm />
          <aside className="cinfo" aria-label="Contact details">
            <h2>Talk to us directly</h2>
            {LINKS.map((l) => (
              <a key={l.k} href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="ico ico--sm"><Icon name={l.icon} size={18} /></span>
                <span><small>{l.k}</small>{l.v}</span>
              </a>
            ))}
            <p style={{ fontSize: ".85rem" }}>QuillSchool is a product of {SITE.company}.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
