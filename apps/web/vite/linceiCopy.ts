/**
 * Upstream copy that speaks to developers, and what a researcher reads
 * instead. Applied to upstream's source as the web bundle is built
 * (linceiBrand.ts), so the source stays upstream's.
 *
 * `from` is exact source text and must occur exactly once in `file`:
 * `node scripts/lincei/identity.ts check` fails otherwise, and so does the
 * build. When upstream rewords a string, update `from` here.
 *
 * Keep upstream's translation wrapper (`gt`, `<T>`, `msg`) in `to`. The
 * catalogs are keyed by a hash of the English, so a replaced string has no
 * translation and shows in English in every language.
 */
export interface CopyRule {
  /** Repository path of the upstream file. */
  readonly file: string;
  readonly from: string;
  readonly to: string;
}

export const COPY_RULES: ReadonlyArray<CopyRule> = [
  {
    file: "apps/web/src/components/settings/providerStatus.ts",
    from: "resolve(msg`Not authenticated · ${{ method: authLabel }}`)",
    to: "resolve(msg`Not signed in · ${{ method: authLabel }}`)",
  },
  {
    file: "apps/web/src/components/settings/providerStatus.ts",
    from: 'resolve(msg("Not authenticated"))',
    to: 'resolve(msg("Not signed in"))',
  },
  {
    file: "apps/web/src/components/chat/DraftHeroHeadline.tsx",
    from: "<T>What should we work on?</T>",
    to: "<T>What do you want to find out?</T>",
  },
  {
    file: "apps/web/src/components/chat/DraftHeroProjectHeading.tsx",
    from: "gt`What should we build in ${{ project: PROJECT_SLOT }}?`",
    to: "gt`What do you want to find out in ${{ project: PROJECT_SLOT }}?`",
  },
  // The same heading where the project picker wraps below it.
  {
    file: "apps/web/src/components/chat/DraftHeroProjectHeading.tsx",
    from: "gt`What should we build?`",
    to: "gt`What do you want to find out?`",
  },
  {
    file: "apps/web/src/components/NoProjectsHero.tsx",
    from: "<T>What should we work on?</T>",
    to: "<T>What do you want to find out?</T>",
  },
  {
    file: "apps/web/src/components/NoProjectsHero.tsx",
    from: "gt`Add a project, or start without one.`",
    to: "gt`Add a project folder, or start without one.`",
  },
  {
    file: "apps/web/src/components/NoProjectsHero.tsx",
    from: "gt`Add a project to start your first thread.`",
    to: "gt`Add a project folder to start.`",
  },
  {
    file: "apps/web/src/components/onboarding/WelcomePage.tsx",
    from: "gt`Review the command, then press Enter to run it.`",
    to: "gt`Press Enter to run the command below. Your browser may open to finish signing in.`",
  },
  {
    file: "apps/web/src/components/onboarding/WelcomePage.tsx",
    from: "folders you worked in, and their git remotes.",
    to: "folders you worked in.",
  },
  {
    file: "apps/web/src/composerPlaceholder.ts",
    from: 'msg("Ask anything. @ files, $ skills, / commands")',
    to: 'msg("Ask a question about your data. @ files, $ skills, / commands")',
  },
  {
    file: "apps/web/src/components/chat/ChatComposer.tsx",
    from: "gt`Enable a provider in Settings to send a message`",
    to: "gt`Sign in to an agent in Settings to send a message`",
  },
  {
    file: "apps/web/src/components/chat/ChatComposer.tsx",
    from: "gt`Enable a provider in Settings`",
    to: "gt`Sign in to an agent in Settings`",
  },
  {
    file: "apps/web/src/components/chat/ChatComposer.tsx",
    from: "gt`Ask anything...`",
    to: "gt`Ask a question...`",
  },
  {
    file: "apps/web/src/components/chat/ComposerControlsBar.tsx",
    from: "gt`Open provider settings` : gt`No provider available`",
    to: "gt`Open agent settings` : gt`No agent available`",
  },
  {
    file: "apps/web/src/components/settings/SettingsSidebarNav.tsx",
    from: "<T>No settings found</T>",
    to: "<T>No settings found. Developer settings appear when Techie mode is on.</T>",
  },
  {
    file: "apps/web/src/components/settings/settingsSearch.ts",
    from: '"/settings/providers": msg("Providers"),',
    to: '"/settings/providers": msg("Agents"),',
  },
  // Lincei's stage label, which a browser shows (the desktop app passes its own; see
  // STAGE in scripts/lincei/identity.ts).
  {
    file: "apps/web/src/branding.logic.ts",
    from: '(input.development ? "Dev" : "Beta")',
    to: '(input.development ? "Dev" : "Alpha")',
  },
];
