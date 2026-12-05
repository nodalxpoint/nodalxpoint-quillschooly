// Builds the QuillSchool website (./quillschool) as a static export under /quillschool
// and copies it to ./public/quillschool, so the NodalXPoint site serves it at
// nodalxpoint.com/quillschool. Runs before `next build` (see package.json "build").
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const app = join(root, "quillschool");
const target = join(root, "public", "quillschool");
const env = { ...process.env, BASE_PATH: "/quillschool", STATIC_EXPORT: "1" };

function run(cmd) {
  console.log(`\n[quillschool] ${cmd}`);
  const r = spawnSync(cmd, { cwd: app, env, stdio: "inherit", shell: true });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

if (!existsSync(join(app, "node_modules")) || process.env.CI || process.env.VERCEL) run("npm ci");
run("npx next build");

// Vercel refuses to deploy any public file under _next/static/immutable/ (reserved for framework output).
if (existsSync(join(app, "out", "_next", "static", "immutable"))) {
  console.error("[quillschool] out/_next/static/immutable exists: set supportsImmutableAssets: false in quillschool/next.config.mjs");
  process.exit(1);
}

rmSync(target, { recursive: true, force: true });
cpSync(join(app, "out"), target, { recursive: true });
console.log(`[quillschool] copied out/ -> public/quillschool`);
