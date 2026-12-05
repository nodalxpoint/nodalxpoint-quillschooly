"use client";
import { useState } from "react";
import { PLANS, BILLING, inr } from "@/data/site";

// Monthly cost = max(minimum billing, students × plan price). GST is extra.
export default function PriceCalc() {
  const [n, setN] = useState(400);
  const [id, setId] = useState("premium");
  const p = PLANS.find((x) => x.id === id);
  const students = Math.max(0, Math.floor(Number(n) || 0));
  const raw = students * p.price;
  const monthly = Math.max(BILLING.minMonthly, raw);
  const gst = Math.round(monthly * BILLING.gst) / 100;
  return (
    <div className="calc on-dark" id="calculator">
      <div>
        <p className="eyebrow">Cost calculator</p>
        <h2>Estimate your monthly cost</h2>
        <p>Enter your active student count and choose a plan.</p>
        <div className="calc__form">
          <label>Active students
            <input type="number" min="0" max="20000" inputMode="numeric" value={n} onChange={(e) => setN(e.target.value)} />
            <input type="range" min="0" max="3000" step="10" value={Math.min(students, 3000)} onChange={(e) => setN(e.target.value)} aria-label="Active students slider" />
          </label>
          <div role="group" aria-label="Plan" className="calc__tabs">
            {PLANS.map((x) => <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name}</button>)}
          </div>
        </div>
      </div>
      <div className="calc__out" aria-live="polite">
        <span className="chip">{p.name} · ₹{p.price} per student / month</span>
        <div className="calc__big" style={{ marginTop: ".8rem" }}>{inr(monthly)} <small>/ month + GST</small></div>
        <ul className="calc__list">
          <li><span>Per year (12 months)</span><b>{inr(monthly * 12)}</b></li>
          <li><span>GST at {BILLING.gst}% per month</span><b>{inr(gst)}</b></li>
          <li><span>WhatsApp messages per month</span><b>{p.wa ? (students * p.wa).toLocaleString("en-IN") : "—"}</b></li>
          <li><span>WhatsApp absence alerts</span><b>{p.wa ? "Free" : "Not included"}</b></li>
        </ul>
        {raw < BILLING.minMonthly && <p className="calc__foot"><b>Minimum billing applies:</b> {students} × ₹{p.price} = {inr(raw)}, so the ₹1,500 monthly minimum is charged.</p>}
        <p className="calc__foot">Estimate only. Billed once per academic session on the active student count.</p>
      </div>
    </div>
  );
}
