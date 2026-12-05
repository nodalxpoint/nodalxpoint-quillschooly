import { SITE } from "@/data/site";

// Per-page metadata. Each page gets its own canonical, og:url, og:title and twitter tags
// (otherwise every page inherits the home page's Open Graph values from the layout).
// Setting openGraph in a page drops the inherited opengraph-image file, so it is listed here explicitly.
const IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "QuillSchool School ERP: " + SITE.tagline };

export function pageMeta({ title, description, path, absoluteTitle = false }) {
  const full = absoluteTitle ? title : title + " | " + SITE.name;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: SITE.name, type: "website", locale: "en_IN", images: [IMAGE] },
    twitter: { card: "summary_large_image", title: full, description, images: [IMAGE] },
  };
}
