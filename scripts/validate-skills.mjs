#!/usr/bin/env node
// Validates every skill in skills/ against Pure Skills' portability rules.
// Zero dependencies. Run with: node scripts/validate-skills.mjs
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, resolve, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const skillsDir = join(root, "skills");
const errors = [];
const warnings = [];

const EXPECTED = [
  "pure-flow",
  "pure-grill",
  "pure-plan",
  "pure-build",
  "pure-debug",
  "pure-verify",
  "pure-review",
  "pure-secure",
  "pure-ship",
  "pure-maintain",
  "pure-forge",
];

const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FORBIDDEN_FRONTMATTER = ["allowed-tools"]; // experimental; avoid relying on it

function fail(skill, msg) {
  errors.push(`${skill}: ${msg}`);
}
function warn(skill, msg) {
  warnings.push(`${skill}: ${msg}`);
}

function parseFrontmatter(text) {
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return null;
  const end = text.indexOf("\n---", 4);
  if (end === -1) return null;
  const block = text.slice(4, end);
  const fields = {};
  let currentKey = null;
  for (const raw of block.split(/\r?\n/)) {
    if (!raw.trim()) continue;
    const m = raw.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (m) {
      currentKey = m[1];
      fields[currentKey] = m[2].trim().replace(/^["']|["']$/g, "");
    } else if (currentKey && /^\s+/.test(raw)) {
      fields[currentKey] += " " + raw.trim();
    }
  }
  return fields;
}

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function extractLinks(md) {
  const links = [];
  // markdown links [text](target) and inline code paths to local references
  for (const m of md.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = m[1].split("#")[0].trim();
    if (!target) continue;
    if (/^(https?:|mailto:|#)/i.test(target)) continue;
    links.push(target);
  }
  for (const m of md.matchAll(/`((?:references|scripts|assets)\/[^`\s]+)`/g)) {
    links.push(m[1]);
  }
  return links;
}

if (!existsSync(skillsDir)) {
  console.error("skills/ directory not found");
  process.exit(1);
}

const dirs = readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

for (const expected of EXPECTED) {
  if (!dirs.includes(expected)) fail("repo", `missing expected skill directory: ${expected}`);
}
for (const d of dirs) {
  if (!EXPECTED.includes(d)) warn("repo", `extra skill directory not in expected list: ${d}`);
}

for (const name of dirs) {
  const dir = join(skillsDir, name);
  const skillMd = join(dir, "SKILL.md");
  if (!existsSync(skillMd)) {
    fail(name, "missing SKILL.md");
    continue;
  }
  const text = readFileSync(skillMd, "utf8");
  const fm = parseFrontmatter(text);
  if (!fm) {
    fail(name, "missing or malformed YAML frontmatter");
    continue;
  }
  for (const key of ["name", "description"]) {
    if (!fm[key]) fail(name, `missing required frontmatter field: ${key}`);
  }
  if (fm.name && fm.name !== name) fail(name, `frontmatter name "${fm.name}" does not match folder`);
  if (fm.name && (fm.name.length > 64 || !NAME_RE.test(fm.name))) {
    fail(name, "name must be 1-64 lowercase letters, digits, hyphens; no leading/trailing/double hyphens");
  }
  if (fm.description) {
    if (fm.description.length > 1024) fail(name, `description too long (${fm.description.length}/1024)`);
    if (!/^Use when\b/i.test(fm.description)) warn(name, "description should start with 'Use when...'");
  }
  for (const bad of FORBIDDEN_FRONTMATTER) {
    if (fm[bad]) fail(name, `avoid frontmatter field: ${bad}`);
  }

  const body = text.replace(/^---[\s\S]*?\n---\s*/, "");
  const lineCount = body.split(/\r?\n/).length;
  if (lineCount > 500) fail(name, `SKILL.md body is ${lineCount} lines (max 500)`);
  else if (lineCount > 350) warn(name, `SKILL.md body is ${lineCount} lines; consider moving detail to references/`);
  const approxTokens = Math.ceil(body.length / 4);
  if (approxTokens > 5000) warn(name, `SKILL.md body is ~${approxTokens} tokens (recommended < 5000)`);

  // No relative paths escaping the skill folder.
  for (const link of extractLinks(body)) {
    if (link.includes("..")) fail(name, `reference escapes skill folder: ${link}`);
    if (link.startsWith("/")) fail(name, `absolute local reference not allowed: ${link}`);
    const target = join(dir, link);
    if (!existsSync(target)) fail(name, `referenced file does not exist: ${link}`);
  }

  // Every file in the skill folder must be reachable or at least not cross-linked.
  for (const file of walk(dir)) {
    const rel = relative(dir, file);
    if (rel.endsWith("SKILL.md")) continue;
    if (rel.startsWith("..")) fail(name, `file escapes skill folder: ${rel}`);
  }

  // Check references themselves do not escape the skill folder.
  for (const file of walk(dir)) {
    if (!file.endsWith(".md")) continue;
    const t = readFileSync(file, "utf8");
    for (const link of extractLinks(t)) {
      if (link.includes("..")) fail(name, `reference in ${relative(dir, file)} escapes skill folder: ${link}`);
    }
  }
}

const skillCount = readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).length;
console.log(`Validated ${skillCount} skills.`);

if (warnings.length) {
  console.log("\nWarnings:");
  for (const w of warnings) console.log("  - " + w);
}
if (errors.length) {
  console.error("\nErrors:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log("All checks passed.");
