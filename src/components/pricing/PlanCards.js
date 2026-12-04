import Link from "next/link";
import { PLANS, PLAN_ROWS } from "@/data/site";
import Icon from "@/components/ui/Icon";

// Short feature list per plan, derived from PLAN_ROWS so it never drifts from the table.
const featuresFor = (idx) =>
  PLAN_ROWS.filter((r) => r[2 + idx]).map((r) => {
    const v = r[2 + idx];
    if (v === true) return r[0];
    if (r[0] === "WhatsApp messages") return `${v} WhatsApp messages per student / month`;
    return `${r[0]} (${String(v).toLowerCase()})`;
  });

export default function PlanCards({ compact = false }) {
  return (
    <div className="plans">
      {PLANS.map((p, i) => (
        <article key={p.id} className={"plan" + (p.pop ? " plan--pop" : "") + (p.id === "pro" ? " plan--dark" : "")} data-reveal data-delay={i * 0.08}>
          {p.pop && <span className="plan__badge">Most popular</span>}
          <h3>{p.name}</h3>
          <div className="plan__price">₹{p.price}</div>
          <div className="plan__per">per student per month</div>
          <div className="plan__year">₹{p.year} a year <small>per student</small></div>
          <p>{p.blurb}</p>
          {!compact && <ul className="ticks">{featuresFor(i).map((f) => <li key={f}><Icon name="check" size={16} />{f}</li>)}</ul>}
          <Link href={"/contact?plan=" + p.id} className={"btn " + (p.id === "pro" ? "btn--white" : p.pop ? "btn--solid" : "btn--line")}>Book a demo</Link>
        </article>
      ))}
    </div>
  );
}
