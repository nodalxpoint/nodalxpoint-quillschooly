// BASE_PATH is empty for the quillschool.com deployment (site served at the domain root).
// The "zone" deployment sets BASE_PATH=/quillschool so nodalxpoint.com/quillschool can proxy to it
// (Next.js multi-zones). See CLAUDE.md, section 8.
const basePath = (process.env.BASE_PATH || "").replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  basePath,
  // next/image does not add basePath to `src`; site.js reads this to prefix public files.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
