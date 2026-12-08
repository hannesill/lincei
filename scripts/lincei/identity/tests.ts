import {
  type Rules,
  BUNDLE_ID,
  REPOSITORY,
  NAME,
  SCHEME,
  SLUG,
  HOME,
  POLICY,
  EVERY_TOKEN,
} from "./tokens.ts";

/** Upstream tests that pin identity literals. */
export const TEST_FILES: Readonly<Record<string, Rules>> = {
  // Upstream tests that assert the values above. When an upstream merge brings
  // a test that fails only on an identity literal, add it with the tokens it pins.
  "apps/desktop/src/app/DesktopAppIdentity.test.ts": {
    tokens: EVERY_TOKEN,
    exact: [['{ stage: "Beta", environment: {} }', '{ stage: "Alpha", environment: {} }']],
  },
  "apps/desktop/src/app/DesktopCliShim.test.ts": { tokens: NAME },
  "apps/server/src/provider/ProviderRegistry.test.ts": {
    tokens: [
      ["Codex is disabled in T3 Code settings.", "Codex is disabled in Lincei settings."],
      [
        "Codex CLI is not signed in. Sign in from Codex's provider settings, or run `codex login`.",
        "Sign in with your ChatGPT account to use it.",
      ],
    ],
  },
  "apps/server/src/provider/providerStatusCache.test.ts": {
    tokens: [["Codex is disabled in T3 Code settings.", "Codex is disabled in Lincei settings."]],
  },
  "apps/desktop/src/app/DesktopClerk.test.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/app/DesktopEarlyElectronStartup.test.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/app/DesktopEnvironment.test.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/app/DesktopLinuxUrlHandler.test.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/app/DesktopPreReadyPlatform.test.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/app/DesktopUserData.test.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/window/DesktopApplicationMenu.test.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/window/DesktopWindow.test.ts": { tokens: SCHEME },
  // The relaunch drops the link that launched the app, matching the scheme in any case.
  "apps/desktop/src/app/DesktopLifecycle.test.ts": {
    tokens: SCHEME,
    exact: [['"T3CODE://pair?token=spent"', '"LINCEI://pair?token=spent"']],
  },
  "apps/server/src/cli/app.test.ts": { tokens: HOME },
  "apps/server/src/cloud/bootService.test.ts": { tokens: EVERY_TOKEN },
  "packages/shared/src/cliRelease.test.ts": { tokens: REPOSITORY },
  "packages/shared/src/codexAuthHandoff.test.ts": { tokens: SCHEME },
  "packages/shared/src/providerAuthReturnUrl.test.ts": { tokens: [...SCHEME, ...SLUG] },
  "packages/shared/src/promptLinks.test.ts": { tokens: SCHEME },
  "apps/server/src/auth/EnvironmentAuth.test.ts": { tokens: SCHEME },
  "packages/ssh/src/tunnel.test.ts": { tokens: [...REPOSITORY, ...HOME] },
  "packages/ssh/src/launcherTestHarness.ts": { tokens: HOME },
  "apps/desktop/gnome-extension/captureService.test.js": { tokens: NAME },
  "apps/desktop/src/wsl/DesktopWslEnvironment.test.ts": { tokens: [...SLUG, ...HOME] },
  "packages/shared/src/managedPolicyFile.test.ts": { tokens: NAME },
  "apps/server/src/policy/policyTemplates.test.ts": { tokens: [...BUNDLE_ID, ...NAME, ...POLICY] },
  "apps/desktop/src/snapShot/GnomeCaptureSetup.test.ts": { tokens: SLUG },
  "scripts/install.test.ts": {
    tokens: NAME,
    exact: [['NodePath.join(root, "bin/t3")', 'NodePath.join(root, "bin/lincei")']],
  },
  "scripts/build-desktop-artifact.test.ts": {
    tokens: [...BUNDLE_ID, ...NAME],
    exact: [
      // A regular expression, where the bundle id's dots are escaped.
      [
        "ABC1234567\\.com\\.t3tools\\.t3code\\.webauthn",
        "ABC1234567\\.studio\\.lincei\\.app\\.webauthn",
      ],
    ],
  },
};
