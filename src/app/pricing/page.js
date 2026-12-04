import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import PlanCards from "@/components/pricing/PlanCards";
import PriceCalc from "@/components/forms/PriceCalc";
import Faq from "@/components/home/Faq";
import Cta from "@/components/home/Cta";
import { PLANS, PLAN_ROWS, BILLING, FAQS } from "@/data/site";

export const metadata = pageMeta({
  title: "Pricing | School ERP from ₹6 per student per month",
  description: "QuillSchool pricing: Basic ₹6, Premium ₹9, Pro ₹14 per active student per month. All 15 modules, automatic backup, WhatsApp absence alerts and message credits.",
  path: "/pricing",
});

const cell = (v) => v === true ? <><Icon name="check" size={20} className="tick" /><span className="sr">Included</span></>
  : v === false ? <><span className="dash" aria-hidden="true">—</span><span className="sr">Not included</span></>
  : <span className="val">{v}</span>;

export default function Pricing() {
  const prem = PLANS.find((p) => p.id === "premium");
  return (
    <>
      <PageHero eyebrow="Subscription plans" title="Simple pricing. Choose your plan." text="Every plan includes everything in QuillSchool, priced per active student." crumbs={[{ label: "Pricing" }]} />
      <section className="section">
        <div className="container">
          <PlanCards />
          <div className="ptable" data-reveal>
            <table>
              <caption className="sr">Plan comparison</caption>
              <thead><tr><th scope="col">What’s included</th>{PLANS.map((p) => <th key={p.id} scope="col">{p.name}</th>)}</tr></thead>
              <tbody>{PLAN_ROWS.map(([name, sub, ...v]) => (
                <tr key={name}><td><b>{name}</b>{sub && <small>{sub}</small>}</td>{v.map((x, i) => <td key={i}>{cell(x)}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <PriceCalc />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="WhatsApp credits" title="How WhatsApp credits work" />
          <div className="grid g2" style={{ alignItems: "stretch" }}>
            <div className="card" data-reveal>
              <p style={{ color: "var(--mute)" }}>Premium and Pro include free absence alerts and WhatsApp credits that grow with your student count and renew monthly. Extra messages cost ₹{BILLING.extraMsg} each.</p>
              <ul className="notes">{BILLING.notes.map((n) => <li key={n}>• {n}</li>)}</ul>
            </div>
            <div className="example on-dark" data-reveal>
              <p className="eyebrow">Example · Premium</p>
              <p>400 students pay</p>
              <b>₹{(400 * prem.price).toLocaleString("en-IN")} / month</b>
              <p>and get {(400 * prem.wa).toLocaleString("en-IN")} WhatsApp messages every month, plus free absence alerts.</p>
            </div>
          </div>
        </div>
      </section>

      <Faq items={FAQS.filter((f) => f.tags.includes("pricing") || f.tags.includes("whatsapp"))} soft />
      <Cta title="Not sure which plan fits?" text="Book a demo and we will help you pick the right plan for your student count." />
    </>
  );
}
