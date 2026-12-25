import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const REQUIRED = [
  "README.md",
  "AGENTS.md",
  "CLAUDE.md",
  "package.json",
  "scripts/smoke-electron.mjs",
  "package-lock.json",
  "tsconfig.json",
  "tests/run-tests.mjs",
  "apps/desktop/src/main.cjs",
  "apps/desktop/src/preload.cjs",
  "apps/desktop/src/renderer/index.html",
  "apps/desktop/src/security/asset-path.cjs",
  "apps/desktop/src/security/ipc-guard.cjs",
  "tests/security/ipc-guard.test.mjs",
  "packages/domain/src/measurements.mjs",
  "packages/domain/src/label-design.mjs",
  "packages/domain/src/label-layout.mjs",
  "packages/application/src/create-label-design.mjs",
  "packages/application/src/ports/design-repository.mjs",
  "adapters/persistence/indexeddb/design-repository.mjs",
  "tests/application/indexeddb-design-repository.test.mjs",
  "docs/FOUNDATION-CONSTITUTION.md",
  "docs/ARCHITECTURE.md",
  "docs/MIGRATION-STRATEGY.md",
  "docs/AI-ENGINEERING-WORKFLOW.md",
  "docs/QUALITY-GATES.md",
  "docs/SECURITY-BASELINE.md",
  "docs/architecture/DOMAIN-MODEL.md",
  "docs/architecture/ELECTRON-SHELL-THREAT-MODEL.md",
  "docs/decisions/ADR-0008-foundation-implementation-slice.md",
  "docs/decisions/ADR-0009-first-label-design-vertical-slice.md",
  "docs/decisions/ADR-0010-electron-security-patch-upgrade.md",
  "docs/architecture/PERSISTENCE-AND-FILE-FORMATS.md",
  "docs/architecture/PRINTING-AND-PREFLIGHT.md",
  "docs/architecture/ELECTRON-IPC-CONTRACT.md",
  "docs/architecture/EDITOR-INTERACTION-CONTRACT.md",
  "docs/audit/SOURCE-REPOSITORY-AUDIT.md",
  "docs/audit/V3-FEATURE-INVENTORY.md",
  "docs/audit/KIT-COMPATIBILITY-REPORT.md",
  "docs/audit/TEST-BASELINE-AND-EVIDENCE.md",
  "docs/decisions/ADR-0005-initial-renderer-and-language-strategy.md",
  "docs/decisions/ADR-0006-local-persistence-strategy.md",
  "docs/decisions/ADR-0007-testing-and-ci-baseline.md"
];

function markdownFiles(dir = ROOT) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "dist") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...markdownFiles(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) found.push(full);
  }
  return found;
}

function localLinks(markdown) {
  const source = markdown.replace(/```[\s\S]*?```/g, "");
  const links = [];
  const pattern = /!?\[[^\]]*\]\(([^)]+)\)/g;
  for (const match of source.matchAll(pattern)) {
    let target = match[1].trim();
    if (target.startsWith("<") && target.includes(">")) target = target.slice(1, target.indexOf(">"));
    target = target.split(/\s+/)[0];
    if (!target || target.startsWith("#") || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(target)) continue;
    const filePart = target.split(/[?#]/, 1)[0];
    if (!filePart) continue;
    let decoded;
    try { decoded = decodeURIComponent(filePart); } catch { decoded = filePart; }
    links.push(decoded);
  }
  return links;
}

test("required foundation files exist", () => {
  const missing = REQUIRED.filter((relative) => !fs.existsSync(path.join(ROOT, relative)));
  assert.deepEqual(missing, [], "Missing required foundation files");
});

test("all local Markdown links resolve inside the repository", () => {
  const missing = [];
  for (const file of markdownFiles()) {
    const markdown = fs.readFileSync(file, "utf8");
    for (const link of localLinks(markdown)) {
      const target = path.resolve(path.dirname(file), link);
      const relative = path.relative(ROOT, target);
      if (relative.startsWith("..") || path.isAbsolute(relative) || !fs.existsSync(target)) {
        missing.push({ from: path.relative(ROOT, file), link });
      }
    }
  }
  assert.deepEqual(missing, [], "Broken or escaping local Markdown links");
});
