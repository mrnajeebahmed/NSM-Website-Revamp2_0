import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");
const staticDir = path.join(root, ".next", "static");
const publicDir = path.join(root, "public");

if (!existsSync(standalone)) {
  console.error("Missing .next/standalone. Build with output: 'standalone' first.");
  process.exit(1);
}
if (!existsSync(staticDir)) {
  console.error("Missing .next/static.");
  process.exit(1);
}

function copyStatic(nextDir) {
  mkdirSync(nextDir, { recursive: true });
  cpSync(staticDir, path.join(nextDir, "static"), { recursive: true });
}

copyStatic(path.join(standalone, ".next"));
if (existsSync(publicDir)) {
  cpSync(publicDir, path.join(standalone, "public"), { recursive: true });
}

function walk(dir, found = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (name === "node_modules" || name === "static") continue;
    const stat = statSync(full);
    if (stat.isDirectory()) {
      if (name === ".next") copyStatic(full);
      else walk(full, found);
    } else if (name === "server.js") found.push(full);
  }
  return found;
}

const servers = walk(standalone);
if (!existsSync(path.join(standalone, ".next", "static"))) {
  console.error("Static files were not copied into the standalone server.");
  process.exit(1);
}
console.log("Standalone static assets ready.");
for (const server of servers) console.log("server", path.relative(root, server));
