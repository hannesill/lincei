// @effect-diagnostics nodeBuiltinImport:off globalConsole:off - Standalone maintenance script: synchronous file rewrites, no Effect runtime.
/**
 * Lincei's identity, written as edits to upstream T3 Code files.
 *
 * Lincei must never share a bundle id, URL scheme, data directory, background
 * service, or release feed with a T3 Code install on the same machine, and
 * upstream spells those values as literals. Rather than hand-editing them (and
 * re-resolving the same conflicts on every upstream merge), the edits live
 * here and are applied by this script:
 *
 *   node scripts/lincei/identity.ts apply   rewrite the governed files
 *   node scripts/lincei/identity.ts check   fail if any governed file is stale
 *
 * After `git merge` reports a conflict in a governed file, take upstream's
 * side (`git checkout --theirs <file>`) and run `apply`. A rule that no longer
 * matches means upstream changed that line: update the rule in identity/.
 *
 * Display copy ("T3 Code" in UI strings) is not governed here; the web build
 * rewrites it (apps/web/vite/linceiBrand.ts). What that build relies on in
 * upstream's source is checked here, though: the developer copy it replaces
 * (linceiCopy.ts), the attributes its researcher-mode stylesheet selects on
 * (linceiResearcherMode.ts), and the colours and selectors of the default look
 * (linceiTheme.ts, theme.css). Those files are never edited, so `check` is the
 * only thing that notices upstream rewording one.
 */
import * as NodeFS from "node:fs";
import * as NodePath from "node:path";
import * as NodeURL from "node:url";

import { COPY_RULES } from "../../apps/web/vite/linceiCopy.ts";
import { HIDDEN_UNLESS_TECHIE } from "../../apps/web/vite/linceiResearcherMode.ts";
import {
  THEME_SELECTORS,
  THEME_SOURCE_RULES,
  THEME_STYLESHEET,
} from "../../apps/web/vite/linceiTheme.ts";

import { BUILD_FILES } from "./identity/build.ts";
import { RUNTIME_FILES } from "./identity/runtime.ts";
import { TEST_FILES } from "./identity/tests.ts";
import { TEXT_FILES } from "./identity/text.ts";
import type { Rules } from "./identity/tokens.ts";

export type { Rules };

export const GOVERNED_FILES: Readonly<Record<string, Rules>> = {
  ...RUNTIME_FILES,
  ...BUILD_FILES,
  ...TEXT_FILES,
  ...TEST_FILES,
};

const repoRoot = NodePath.resolve(
  NodePath.dirname(NodeURL.fileURLToPath(import.meta.url)),
  "../..",
);

export function rewrite(file: string, rules: Rules, text: string, problems: Array<string>): string {
  let next = text;
  for (const [from, to] of rules.tokens ?? []) next = next.replaceAll(from, to);
  for (const [from, to] of rules.exact ?? []) {
    if (next.includes(from)) next = next.replaceAll(from, to);
    else if (!next.includes(to)) {
      problems.push(`${file}: neither "${from}" nor its replacement is present; update the rule.`);
    }
  }
  return next;
}

function occurrences(text: string, part: string): number {
  return text.split(part).length - 1;
}

/** What the web build needs upstream's source to still say. */
function checkBuildTimeRules(problems: Array<string>): void {
  const read = (file: string): string | null => {
    const absolutePath = NodePath.join(repoRoot, file);
    return NodeFS.existsSync(absolutePath) ? NodeFS.readFileSync(absolutePath, "utf8") : null;
  };
  for (const rule of [...COPY_RULES, ...THEME_SOURCE_RULES]) {
    const text = read(rule.file);
    const found = text === null ? 0 : occurrences(text, rule.from);
    if (found === 1) continue;
    problems.push(
      `${rule.file}: expected ${JSON.stringify(rule.from)} once, found it ${found} times; ` +
        "upstream reworded or moved it, update the rule in apps/web/vite/linceiCopy.ts or linceiTheme.ts.",
    );
  }
  for (const control of HIDDEN_UNLESS_TECHIE) {
    for (const anchor of control.anchors) {
      const text = read(anchor.file);
      if (text !== null && text.includes(anchor.text)) continue;
      problems.push(
        `${anchor.file}: ${JSON.stringify(anchor.text)} is gone, so "${control.what}" is no longer ` +
          "hidden in researcher mode; update apps/web/vite/linceiResearcherMode.ts.",
      );
    }
  }
  checkThemeSelectors(read(THEME_STYLESHEET.file) ?? "", read, problems);
}

const collapse = (text: string): string => text.replace(/\s+/g, " ");

/**
 * The default look's selectors (theme.css) against their list in linceiTheme.ts: every anchor
 * is still in upstream's source, every listed selector is still in the stylesheet, and every
 * attribute or class the stylesheet selects on is listed.
 */
function checkThemeSelectors(
  stylesheet: string,
  read: (file: string) => string | null,
  problems: Array<string>,
): void {
  const css = collapse(stylesheet.replace(/\/\*[\s\S]*?\*\//g, ""));
  const listed = THEME_SELECTORS.map((entry) => ({ entry, selector: collapse(entry.selector) }));
  for (const { entry, selector } of listed) {
    if (!css.includes(selector)) {
      problems.push(
        `${THEME_STYLESHEET.file} no longer contains ${JSON.stringify(entry.selector)}; ` +
          `drop "${entry.what}" from THEME_SELECTORS in apps/web/vite/linceiTheme.ts.`,
      );
    }
    for (const anchor of entry.anchors) {
      const text = read(anchor.file);
      if (text !== null && text.includes(anchor.text)) continue;
      problems.push(
        `${anchor.file}: ${JSON.stringify(anchor.text)} is gone, so the selector for ` +
          `"${entry.what}" may no longer match; update theme.css and its entry in ` +
          "apps/web/vite/linceiTheme.ts, which says what a broken one does.",
      );
    }
  }
  // Attribute selectors and class names, outside comments; numbers such as `.5rem` start with a digit.
  const selectedOn = new Set(css.match(/\[[^\]]+\]|\.(?:[A-Za-z_-]|\\.)(?:[\w-]|\\.)*/g) ?? []);
  for (const part of selectedOn) {
    if (listed.some(({ selector }) => selector.includes(part))) continue;
    problems.push(
      `${THEME_STYLESHEET.file} selects on ${part}, which no entry of THEME_SELECTORS in ` +
        "apps/web/vite/linceiTheme.ts names; add it with the upstream text it depends on.",
    );
  }
}

function run(mode: "apply" | "check"): number {
  const problems: Array<string> = [];
  const stale: Array<string> = [];
  checkBuildTimeRules(problems);
  for (const [file, rules] of Object.entries(GOVERNED_FILES)) {
    const absolutePath = NodePath.join(repoRoot, file);
    if (!NodeFS.existsSync(absolutePath)) {
      problems.push(`${file}: missing; upstream moved or removed it, update the list.`);
      continue;
    }
    const current = NodeFS.readFileSync(absolutePath, "utf8");
    if (/^<{7} /m.test(current)) {
      problems.push(`${file}: has merge conflict markers; resolve them, then run apply again.`);
      continue;
    }
    const next = rewrite(file, rules, current, problems);
    if (next === current) continue;
    stale.push(file);
    if (mode === "apply") NodeFS.writeFileSync(absolutePath, next);
  }
  for (const file of stale) {
    console.log(mode === "apply" ? `rebranded ${file}` : `stale     ${file}`);
  }
  for (const problem of problems) console.error(problem);
  if (problems.length > 0) return 1;
  if (mode === "check" && stale.length > 0) {
    console.error("Run `node scripts/lincei/identity.ts apply`.");
    return 1;
  }
  return 0;
}

// The rules are also read by merge-upstream.ts, which imports this file without running it.
if (process.argv[1] && NodeURL.pathToFileURL(process.argv[1]).href === import.meta.url) {
  const mode = process.argv[2];
  if (mode !== "apply" && mode !== "check") {
    console.error("Usage: node scripts/lincei/identity.ts <apply|check>");
    process.exit(2);
  }
  process.exit(run(mode));
}
