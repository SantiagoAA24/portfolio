import fs from "node:fs/promises";
import path from "node:path";
import { cvByLocale } from "../docs/content/cv";

const ROOT = process.cwd();
const FORBIDDEN = [/azure/i];
const PLACEHOLDER = /\[[^\]\n"`]*[A-Za-zÁÉÍÓÚáéíóúñ]{3,}[^\]\n"`]*\](?!\()/g;
const CODE_FILES = new Set([".ts"]);
const CV_TEXT_FILES = new Set(["en.ts", "es.ts"]);

const errors: string[] = [];
const placeholders = new Map<string, number>();

function compareShape(a: unknown, b: unknown, at: string): void {
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) {
      errors.push(`${at}: array in one locale only`);
      return;
    }
    if (a.length !== b.length) {
      errors.push(`${at}: ${a.length} items in en, ${b.length} in es`);
    }
    a.forEach((item, i) => compareShape(item, b[i], `${at}[${i}]`));
    return;
  }
  if (typeof a === "object" && a !== null && typeof b === "object" && b !== null) {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const key of keys) {
      if (!(key in a)) errors.push(`${at}.${key}: missing in en`);
      else if (!(key in b)) errors.push(`${at}.${key}: missing in es`);
      else
        compareShape(
          (a as Record<string, unknown>)[key],
          (b as Record<string, unknown>)[key],
          `${at}.${key}`,
        );
    }
    return;
  }
  if (typeof a !== typeof b) {
    errors.push(`${at}: ${typeof a} in en, ${typeof b} in es`);
  }
}

async function listFiles(dir: string, exts: string[]): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return listFiles(full, exts);
      return exts.includes(path.extname(entry.name)) ? [full] : [];
    }),
  );
  return files.flat();
}

async function readJson(file: string): Promise<unknown> {
  return JSON.parse(await fs.readFile(path.join(ROOT, file), "utf8"));
}

async function main(): Promise<void> {
  compareShape(cvByLocale.en, cvByLocale.es, "cv");
  compareShape(
    await readJson("messages/en.json"),
    await readJson("messages/es.json"),
    "messages",
  );

  const scanned = [
    ...(await listFiles(path.join(ROOT, "docs/content"), [".ts", ".mdx", ".md"])),
    path.join(ROOT, "messages/en.json"),
    path.join(ROOT, "messages/es.json"),
  ];

  for (const file of scanned) {
    const rel = path.relative(ROOT, file);
    const scanPlaceholders =
      !CODE_FILES.has(path.extname(file)) ||
      CV_TEXT_FILES.has(path.basename(file));
    const lines = (await fs.readFile(file, "utf8")).split("\n");
    lines.forEach((line, i) => {
      for (const pattern of FORBIDDEN) {
        if (pattern.test(line)) {
          errors.push(`${rel}:${i + 1}: forbidden term ${pattern}`);
        }
      }
      if (!scanPlaceholders) return;
      const count = [...line.matchAll(PLACEHOLDER)].length;
      if (count > 0) placeholders.set(rel, (placeholders.get(rel) ?? 0) + count);
    });
  }

  if (placeholders.size > 0) {
    const total = [...placeholders.values()].reduce((a, b) => a + b, 0);
    console.warn(`Pending [placeholders]: ${total}`);
    for (const [file, count] of placeholders) console.warn(`  ${file}: ${count}`);
  }

  if (errors.length > 0) {
    console.error(`Content check failed (${errors.length}):`);
    for (const error of errors) console.error(`  ${error}`);
    process.exit(1);
  }

  console.log("Content check passed: en/es in sync, no forbidden terms.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
