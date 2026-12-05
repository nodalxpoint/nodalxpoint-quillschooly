import Link from "next/link";
import { SITE } from "@/data/site";

// Inner-page hero with breadcrumbs (+ BreadcrumbList JSON-LD).
export default function PageHero({ eyebrow, title, text, crumbs = [], children }) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  const ld = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    // Google needs "item" on every crumb except the last, so crumbs without a link (e.g. "Resources") are left out.
    itemListElement: trail.filter((c, i) => c.href || i === trail.length - 1)
      .map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, ...(c.href ? { item: SITE.url + c.href } : {}) })),
  };
  return (
    <section className="phero">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container">
        <nav aria-label="Breadcrumb"><ol className="crumbs">
          {trail.map((c, i) => <li key={c.label}>{c.href && i < trail.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current={i === trail.length - 1 ? "page" : undefined}>{c.label}</span>}</li>)}
        </ol></nav>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
        {children && <div className="phero__cta">{children}</div>}
      </div>
    </section>
  );
}
