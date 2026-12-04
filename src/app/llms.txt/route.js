import { SITE, ABOUT, MODULES, PLANS, BILLING, ROLES, FAQS } from "@/data/site";

// /llms.txt: plain-text summary for AI assistants and answer engines (GEO/AEO).
// Generated from src/data/site.js so it never drifts from the website.
export const dynamic = "force-static";

export function GET() {
  const u = (p) => SITE.url + p;
  const text = [
    "# " + SITE.name,
    "",
    "> " + ABOUT.summary,
    "",
    ABOUT.company,
    "",
    "## Key facts",
    ...ABOUT.facts.map(([k, v]) => "- " + k + ": " + v),
    "",
    "## Modules (all included in every plan)",
    ...MODULES.map((m) => "- " + m.name + ": " + m.d),
    "",
    "## Pricing (per active student, excluding " + BILLING.gst + "% GST)",
    ...PLANS.map((p) => "- " + p.name + ": ₹" + p.price + " per student per month (₹" + p.year + " per year). " + p.blurb + (p.wa ? " Includes " + p.wa + " WhatsApp messages per student per month and free absence alerts." : "")),
    "- Minimum billing: ₹" + BILLING.minMonthly.toLocaleString("en-IN") + " per school per month. Billed once per academic session on the active student count.",
    "- Extra WhatsApp messages: ₹" + BILLING.extraMsg + " each. Unused credits do not carry forward.",
    "",
    "## Roles",
    ...ROLES.map((r) => "- " + r.name + " (" + r.who + "): " + r.text),
    "",
    "## Frequently asked questions",
    ...FAQS.flatMap((f) => ["### " + f.q, f.a, ""]),
    "## Pages",
    "- [Features](" + u("/features") + "): all 15 modules in detail",
    "- [Pricing](" + u("/pricing") + "): plans, comparison and cost calculator",
    "- [Solutions by role](" + u("/solutions") + ")",
    "- [How it works](" + u("/resources/how-it-works") + "): from demo to go-live",
    "- [FAQs](" + u("/resources/faqs") + ")",
    "- [About](" + u("/about") + "): QuillSchool and NodalXpoint",
    "- [Book a demo](" + u("/contact") + ")",
    "- [Privacy Policy](" + u("/privacy") + ")",
    "- [Terms of Service](" + u("/terms") + ")",
    "",
    "## Contact",
    "- Phone / WhatsApp: " + SITE.phone,
    "- Email: " + SITE.email,
    "- Company: " + SITE.company + " (" + SITE.companyUrl + ")",
    "- ERP login: " + SITE.loginUrl,
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
