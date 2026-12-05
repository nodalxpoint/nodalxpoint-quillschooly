import { ROLES, SITE } from "@/data/site";

export default function sitemap() {
  const routes = [
    ["", 1, "weekly"], ["/features", 0.9, "monthly"], ["/pricing", 0.9, "monthly"], ["/solutions", 0.8, "monthly"],
    ["/contact", 0.8, "yearly"], ["/about", 0.7, "yearly"],
    ["/resources/how-it-works", 0.6, "yearly"], ["/privacy", 0.3, "yearly"], ["/terms", 0.3, "yearly"], ["/resources/faqs", 0.7, "monthly"],
    ...ROLES.map((r) => ["/solutions/" + r.slug, 0.7, "monthly"]),
  ];
  return routes.map(([r, priority, changeFrequency]) => ({ url: SITE.url + r, lastModified: new Date(), changeFrequency, priority }));
}

// Built once at build time (also required for the static export used at nodalxpoint.com/quillschool).
export const dynamic = "force-static";
