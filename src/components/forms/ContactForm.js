"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE, PLANS, waLink } from "@/data/site";

// No backend: the form opens the visitor's email app (mailto) or WhatsApp with the details filled in.
const EMPTY = { name: "", role: "", school: "", city: "", phone: "", email: "", students: "", plan: "", msg: "" };

export default function ContactForm() {
  const [f, setF] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan");
    if (plan && PLANS.some((p) => p.id === plan)) setF((s) => ({ ...s, plan }));
  }, []);

  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const planName = PLANS.find((p) => p.id === f.plan)?.name || "Not sure yet";
  const body = [
    "Name: " + f.name, "Role: " + (f.role || "-"), "School: " + f.school, "City: " + (f.city || "-"),
    "Phone: " + f.phone, "Email: " + (f.email || "-"), "Active students: " + (f.students || "-"), "Plan of interest: " + planName,
    "", f.msg,
  ].join("\n");

  const submit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("QuillSchool demo request - " + f.school)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="cform" onSubmit={submit} data-reveal>
      <h2>Book a free demo</h2>
      <label>Your name<input required name="name" autoComplete="name" value={f.name} onChange={on("name")} /></label>
      <label><span>Your role <small>(optional)</small></span><input name="role" placeholder="Principal, owner, accountant…" autoComplete="organization-title" value={f.role} onChange={on("role")} /></label>
      <label>School name<input required name="school" autoComplete="organization" value={f.school} onChange={on("school")} /></label>
      <label><span>City <small>(optional)</small></span><input name="city" autoComplete="address-level2" value={f.city} onChange={on("city")} /></label>
      <label>Phone<input required type="tel" name="phone" autoComplete="tel" pattern="[0-9+\s\-]{8,}" title="Enter a valid phone number" value={f.phone} onChange={on("phone")} /></label>
      <label><span>Email <small>(optional)</small></span><input type="email" name="email" autoComplete="email" value={f.email} onChange={on("email")} /></label>
      <label><span>Active students <small>(approx.)</small></span><input type="number" min="0" name="students" inputMode="numeric" value={f.students} onChange={on("students")} /></label>
      <label>Plan of interest
        <select name="plan" value={f.plan} onChange={on("plan")}>
          <option value="">Not sure yet</option>
          {PLANS.map((p) => <option key={p.id} value={p.id}>{p.name} (₹{p.price} / student / month)</option>)}
        </select>
      </label>
      <label className="full"><span>Message <small>(optional)</small></span><textarea rows="4" name="msg" placeholder="Tell us what you want to see in the demo" value={f.msg} onChange={on("msg")} /></label>
      <div className="full cform__act">
        <button className="btn btn--solid btn--lg" type="submit">Send by email</button>
        <a className="btn btn--wa btn--lg" target="_blank" rel="noopener noreferrer" href={waLink("Hi, I would like a demo of QuillSchool.\n\n" + body)}>Send on WhatsApp</a>
      </div>
      <p className="full cform__fine">Both buttons open an app on your device with your details filled in; nothing is sent until you press send there. See our <Link href="/privacy" className="link">Privacy Policy</Link>.</p>
      {sent && <p className="full cform__ok" role="status">Your email app should have opened. Please press send there, or call us on {SITE.phone}.</p>}
    </form>
  );
}
