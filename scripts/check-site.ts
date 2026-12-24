#!/usr/bin/env node
/**
 * Static checks for the site: no legacy runtime, vendor leftovers or filler copy
 * in the source, public files or build output, no React effect hooks, and an asset
 * folder where every reference resolves, nothing is unused and photographs
 * are WebP. In the build output every local link and asset must exist and sit
 * under BASE_PATH when that is set.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = fileURLToPath(new URL("../", import.meta.url));

const publicDirectory = join(appRoot, "public");

const clientDirectory = join(appRoot, "dist", "client");

const requireBuild = process.argv.includes("--require-build");

const sourceTypes = new Set([".astro", ".ts", ".tsx", ".css", ".md"]);

const emittedTypes = new Set([".html", ".js", ".css", ".svg"]);

const legacyRasterTypes = new Set([".png", ".jpg", ".jpeg", ".gif"]);

// iOS only accepts a PNG for the home screen icon.
const rasterExceptions = new Set(["apple-touch-icon.png"]);

type Pattern = [label: string, pattern: RegExp];

const violations: string[] = [];

function* walk(directory: string): Generator<string> {
  if (!existsSync(directory)) return;

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);

    if (entry.isDirectory()) {
      yield* walk(fullPath);
    } else if (entry.isFile()) {
      yield fullPath;
    }
  }
}

const forbiddenPackages = /^(?:@radix-ui\/|@base-ui\/|@webflow\/|jquery$|webflow$|webflow-js$)/i;

const manifest = JSON.parse(readFileSync(join(appRoot, "package.json"), "utf8"));

for (const group of ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]) {
  for (const name of Object.keys(manifest[group] ?? {})) {
    if (forbiddenPackages.test(name)) {
      violations.push("package.json: forbidden " + group + " dependency " + name);
    }
  }
}

const vendorPatterns: Pattern[] = [
  ["Webflow or template vendor reference", /webflow|website-files|brix ?templates|d3e54v103j8qbb/i],
  ["Webflow markup", /\bdata-wf-[a-z-]+=|\bdata-w-id=|\bclass="[^"]*\bw-(?:nav|dropdown|slider|tab|form|richtext|lightbox|dyn|layout|embed)\b/i],
  ["jQuery bundle", /jquery(?:-[\d.]+)?(?:\.min)?\.js|["'/]jquery["'/]/i],
];

const fillerPatterns: Pattern[] = [
  ["filler copy", /\b(?:lorem|ipsum|consectetur|dolor sit amet)\b/i],
];

const sourcePatterns: Pattern[] = [
  ...vendorPatterns,
  ...fillerPatterns,
  ["React effect hook", /\buse(?:Layout|Insertion)?Effect\b/],
  ["legacy import", /(?:\bfrom\s*|\bimport\s*|\brequire\s*\()\s*["'](?:@radix-ui\/|@base-ui\/|jquery(?:\/|["']))/i],
  ["CommonJS", /\brequire\s*\(|\bmodule\.exports\b/],
  ["style block; use Tailwind utilities or global.css", /<style\b/],
  ["hand-built tabs; use components/ui/tabs", /role="tab(?:list|panel)?"/],
];

function checkFile(file: string, content: string, patterns: Pattern[]) {
  for (const [label, pattern] of patterns) {
    const hit = pattern.exec(content);

    if (hit) {
      const line = content.slice(0, hit.index).split("\n").length;
      violations.push(relative(appRoot, file) + ":" + line + ": " + label);
    }
  }
}

const assetReference = /\/assets\/[\w./-]+\.\w+/g;

let sourceText = "";

let sourceCount = 0;

for (const file of walk(join(appRoot, "src"))) {
  if (!sourceTypes.has(extname(file))) continue;
  const content = readFileSync(file, "utf8");
  sourceCount++;
  sourceText += content;
  checkFile(file, content, sourcePatterns);

  for (const [reference] of content.matchAll(assetReference)) {
    if (!existsSync(join(publicDirectory, reference))) {
      violations.push(relative(appRoot, file) + ": missing asset " + reference);
    }
  }
}

// Everything here is TypeScript; oxlint's vendored plugin is the only bundle.
for (const directory of ["src", "scripts", "tests"]) {
  for (const file of walk(join(appRoot, directory))) {
    if (/\.(?:[cm]?js|jsx)$/.test(file)) violations.push(relative(appRoot, file) + ": convert this module to TypeScript");
  }
}

let assetCount = 0;

for (const file of walk(publicDirectory)) {
  const extension = extname(file);

  const name = basename(file);

  assetCount++;

  if (extension === ".html") {
    violations.push(relative(appRoot, file) + ": HTML pages belong in src/pages");
  }

  if (legacyRasterTypes.has(extension) && !rasterExceptions.has(name)) {
    violations.push(relative(appRoot, file) + ": convert this image to WebP");
  }

  // A phone-size variant is used whenever its full-size image is.
  if (!sourceText.includes(name.replace(/-960\.webp$/, ".webp")) && name !== "favicon.ico") {
    violations.push(relative(appRoot, file) + ": unused asset");
  }

  if (emittedTypes.has(extension)) {
    checkFile(file, readFileSync(file, "utf8"), vendorPatterns);
  }
}

if (requireBuild && !existsSync(join(clientDirectory, "index.html"))) {
  violations.push("dist/client: missing build output; run npm run build first");
}

let outputCount = 0;

// Built with BASE_PATH set, every local URL must carry that prefix.
const base = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

function checkLocalUrl(url: string) {
  const path = decodeURI(url.replace(/[?#].*$/, ""));

  if (path !== base && !path.startsWith(base + "/")) return "URL outside the base path";

  const target = join(clientDirectory, path.slice(base.length));

  const candidates = [target, target + ".html", join(target, "index.html")];

  const found = candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile());

  if (!found) return "broken local URL";
  const anchor = url.split("#")[1];

  return anchor && !readFileSync(found, "utf8").includes('id="' + anchor + '"') ? "missing anchor" : "";
}

for (const file of walk(clientDirectory)) {
  if (!emittedTypes.has(extname(file))) continue;
  const content = readFileSync(file, "utf8");
  outputCount++;
  checkFile(file, content, vendorPatterns);

  if (extname(file) !== ".html") continue;

  for (const [, attribute, value = ""] of content.matchAll(/\s(href|src|srcset|poster|component-url|renderer-url)="([^"]*)"/g)) {
    const urls = attribute === "srcset" ? value.split(",").map((part) => part.trim().split(" ")[0] ?? "") : [value];

    for (const url of urls) {
      if (!url.startsWith("/") || url.startsWith("//")) continue;
      const problem = checkLocalUrl(url);

      if (problem) violations.push(relative(appRoot, file) + ": " + problem + " " + url);
    }
  }
}

console.log(
  "Site check: " +
    sourceCount + " source files, " +
    assetCount + " public assets, " +
    outputCount + " built text files."
);

if (violations.length > 0) {
  for (const message of violations) console.error("FAIL " + message);
  process.exitCode = 1;
} else {
  console.log("PASS no legacy runtime or vendor references, no filler copy, no effect hooks, all local URLs resolve.");
}
