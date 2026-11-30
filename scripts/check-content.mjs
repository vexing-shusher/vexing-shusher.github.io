import fs from "fs";
import path from "path";
import { parseVerbatim } from "@retorquere/bibtex-parser/js";

const root = process.cwd();
const failures = [];

function fail(message) {
  failures.push(message);
}

const textExtensions = new Set([".md", ".ts", ".tsx", ".css", ".js", ".mjs", ".bib", ".svg", ".txt", ".html"]);
const forbidden = [
  ["Langfuse", /Langfuse/i],
  ["Kurchatov", /Kurchatov/i],
  ["Georgia", /\bGeorgia\b/i],
  ["United States", /United States/i],
  ["LuraTalk", /LuraTalk/i],
  ["US", /\bUS\b/],
];
const phones = [/\+\d[\d\s().-]{8,}\d/, /\b\d{10,}\b/];
const durations = [/months of/i, /years of experience/i];

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

for (const dir of ["content", "app", "components"]) {
  for (const file of walk(path.join(root, dir))) {
    if (!textExtensions.has(path.extname(file))) continue;
    const text = fs.readFileSync(file, "utf8");
    const rel = path.relative(root, file);
    for (const [name, pattern] of forbidden) {
      if (pattern.test(text)) fail(`${rel}: forbidden ${name}`);
    }
    for (const pattern of phones) {
      if (pattern.test(text)) fail(`${rel}: phone-number pattern`);
    }
    for (const pattern of durations) {
      if (pattern.test(text)) fail(`${rel}: counted-duration phrase`);
    }
  }
}

const clickhousePath = path.join(root, "content/projects/clickhouse-ai-cache.md");
if (fs.existsSync(clickhousePath)) {
  const text = fs.readFileSync(clickhousePath, "utf8");
  if (!/^status:\s*in-review\s*$/m.test(text)) {
    fail("content/projects/clickhouse-ai-cache.md: status must be in-review");
  }
  if (/\bmerged\b/i.test(text)) {
    fail("content/projects/clickhouse-ai-cache.md: must not say merged");
  }
}

const bibPath = path.join(root, "content/publications.bib");
if (fs.existsSync(bibPath)) {
  const parsed = parseVerbatim(fs.readFileSync(bibPath, "utf8"));
  if (parsed.errors.length > 0) {
    fail(`bibliography: ${parsed.errors.map((item) => item.error).join("; ")}`);
  }
  const dropped = parsed.entries.some((entry) => entry.key === "vlasov2021modeling");
  if (!dropped) fail("bibliography: missing excluded key vlasov2021modeling");
  const entries = parsed.entries.filter((entry) => entry.key !== "vlasov2021modeling");
  if (entries.length !== 17) fail(`bibliography: expected 17 papers, found ${entries.length}`);
  for (const key of ["davydov2022supervised", "davydov2022monocular"]) {
    if (!entries.some((entry) => entry.key === key)) fail(`bibliography: missing first-author key ${key}`);
  }
  for (const entry of entries) {
    const title = (entry.fields.title ?? "").trim();
    const venue = (entry.fields.journal || entry.fields.booktitle || "").trim();
    if (!title) fail(`bibliography: ${entry.key} has an empty title`);
    if (!venue) fail(`bibliography: ${entry.key} has an empty venue`);
  }
}

function luminance(hex) {
  const value = Number.parseInt(hex.slice(1), 16);
  const channels = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map((channel) => {
    const srgb = channel / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(foreground, background) {
  const left = luminance(foreground);
  const right = luminance(background);
  const lighter = Math.max(left, right);
  const darker = Math.min(left, right);
  return (lighter + 0.05) / (darker + 0.05);
}

const cssPath = path.join(root, "app/globals.css");
if (fs.existsSync(cssPath)) {
  const css = fs.readFileSync(cssPath, "utf8");
  for (const theme of ["light", "dark"]) {
    const block = css.match(new RegExp(`\\[data-theme="${theme}"\\]\\s*\\{([^}]+)\\}`));
    if (!block) {
      fail(`globals.css: missing [data-theme="${theme}"]`);
      continue;
    }
    const tokens = {};
    for (const found of block[1].matchAll(/--(bg|text|dim|accent|amber|green|secondary)\s*:\s*(#[0-9a-fA-F]{6})/g)) {
      tokens[found[1]] = found[2].toLowerCase();
    }
    for (const name of ["text", "dim", "accent", "amber", "green", "secondary"]) {
      if (!tokens.bg || !tokens[name]) {
        fail(`${theme}: missing --bg or --${name}`);
        continue;
      }
      const ratio = contrast(tokens[name], tokens.bg);
      if (ratio < 4.5) fail(`${theme} --${name} on --bg is ${ratio.toFixed(2)}:1`);
    }
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("content check passed");
