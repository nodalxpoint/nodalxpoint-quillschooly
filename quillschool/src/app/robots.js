import { SITE } from "@/data/site";

// Everything is public marketing content. AI search and answer crawlers are allowed by name
// so QuillSchool can be cited in AI answers (GEO). See also /llms.txt.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: AI_BOTS, allow: "/" }],
    sitemap: SITE.url + "/sitemap.xml",
    host: SITE.url,
  };
}

// Built once at build time (also required for the static export used at nodalxpoint.com/quillschool).
export const dynamic = "force-static";
