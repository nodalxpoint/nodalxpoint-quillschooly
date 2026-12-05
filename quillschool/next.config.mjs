// BASE_PATH is empty when this site is served at a domain root (quillschool.com).
// Inside the NodalXPoint site it is built by ../scripts/build-quillschool.mjs with
// BASE_PATH=/quillschool and STATIC_EXPORT=1: the static HTML in `out/` is copied to
// ../public/quillschool and served at nodalxpoint.com/quillschool. See ../CLAUDE.md.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const basePath = (process.env.BASE_PATH || "").replace(/\/+$/, "");
const staticExport = process.env.STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  basePath,
  // next/image does not add basePath to `src`; site.js reads this to prefix public files.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // This app lives inside the NodalXPoint repo, which has its own lockfile one level up.
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
  ...(staticExport && {
    output: "export",
    // A static export has no image optimisation server.
    images: { unoptimized: true },
    // On Vercel the Next.js adapter turns on immutable assets, which puts chunks in
    // _next/static/immutable/. Vercel rejects that folder inside public/ (where this export
    // is copied), so keep all chunks in _next/static/.
    supportsImmutableAssets: false,
  }),
};

export default nextConfig;
