import type { NextConfig } from "next";

// QuillSchool (./quillschool) is exported as static HTML under /quillschool and copied to
// public/quillschool by scripts/build-quillschool.mjs before `next build`.
// Files that exist (JS, CSS, images, llms.txt...) are served directly from public/.
// "afterFiles" rewrites only run when no file matched, and map clean URLs to the HTML pages:
//   /quillschool          -> /quillschool/index.html
//   /quillschool/features -> /quillschool/features.html
// See CLAUDE.md section 4.
const nextConfig: NextConfig = {
  reactCompiler: true,

  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/quillschool", destination: "/quillschool/index.html" },
        { source: "/quillschool/:path+", destination: "/quillschool/:path+.html" },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
