/** The spellings `identity.ts` replaces, shared by the rule tables beside this file. */
export type Replacement = readonly [from: string | RegExp, to: string];

/** Upstream's spellings of the product's identity. */
export const BUNDLE_ID: ReadonlyArray<Replacement> = [
  ["com.t3tools.T3Code", "studio.lincei.Lincei"],
  ["com.t3tools.t3code", "studio.lincei.app"],
];
export const REPOSITORY: ReadonlyArray<Replacement> = [["pingdotgg/t3code", "hannesill/lincei"]];
// Lincei's stage label is its own: upstream calls T3 Code "Beta", Lincei is still "Alpha".
const STAGE: ReadonlyArray<Replacement> = [
  ["T3 Code (Beta)", "Lincei (Alpha)"],
  ["T3 Code Beta", "Lincei Alpha"],
];
export const NAME: ReadonlyArray<Replacement> = [
  ...STAGE,
  ["T3-Code-", "Lincei-"],
  ["T3 Code", "Lincei"],
];
export const SCHEME: ReadonlyArray<Replacement> = [
  ["t3code-dev://", "lincei-dev://"],
  ["t3code://", "lincei://"],
  ['"t3code-dev:"', '"lincei-dev:"'],
  ['"t3code:"', '"lincei:"'],
];
// Profile directories, schemes, and service names; not the `t3code/<rule>` lint directives, and
// not the systemd slice that holds both apps' agents under one memory limit (README).
export const SLUG: ReadonlyArray<Replacement> = [
  [/t3code(?!\/(?:no|prefer|require|namespace)-|-agents)/g, "lincei"],
];
// The `.t3` home directory, but not `.t3Home`, `t3.json`, or `app.t3.codes`.
export const HOME: ReadonlyArray<Replacement> = [[/(?<![\w-])\.t3(?![\w.-])/g, ".lincei"]];
// The GNOME Shell extension that takes Linux SnapShots: its uuid, which is the folder GNOME
// installs it in, and the D-Bus name it owns. The uuid mirrors the bundle id.
export const GNOME_EXTENSION: ReadonlyArray<Replacement> = [
  ["snap-shot@t3.codes", "snap-shot@lincei.studio"],
  ["T3SnapShot", "LinceiSnapShot"],
];
// The registry key a Windows managed policy is read from (a backslash-escaped string in source).
export const POLICY: ReadonlyArray<Replacement> = [["T3Tools\\\\T3Code", "Lincei\\\\Lincei"]];
/** Most specific first, so a longer spelling is not broken up by a shorter one. */
export const EVERY_TOKEN = [...BUNDLE_ID, ...REPOSITORY, ...NAME, ...SLUG, ...HOME];
/** Who holds the copyright on what a Lincei build ships: T3 Tools Inc. on upstream's code (LICENSE). */
export const COPYRIGHT = "Copyright © 2026 T3 Tools Inc. and Lincei contributors";

export interface Rules {
  /** Rewritten wherever they occur. */
  readonly tokens?: ReadonlyArray<Replacement>;
  /** Exact text that must be present until it has been replaced. */
  readonly exact?: ReadonlyArray<readonly [from: string, to: string]>;
}
