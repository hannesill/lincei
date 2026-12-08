import {
  type Rules,
  BUNDLE_ID,
  REPOSITORY,
  NAME,
  SCHEME,
  SLUG,
  HOME,
  GNOME_EXTENSION,
  POLICY,
  EVERY_TOKEN,
} from "./tokens.ts";

/** Upstream source the apps and the server run with. */
export const RUNTIME_FILES: Readonly<Record<string, Rules>> = {
  // Files that only spell identity: every token in them is rewritten.
  "apps/desktop/src/app/DesktopEarlyElectronStartup.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/app/DesktopEnvironment.ts": {
    tokens: EVERY_TOKEN,
    exact: [['? "Nightly" : "Beta";', '? "Nightly" : "Alpha";']],
  },
  "apps/desktop/src/app/DesktopLegacyLocalStorage.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/app/DesktopStatePaths.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/app/DesktopUserData.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/electron/ElectronProtocol.ts": { tokens: EVERY_TOKEN },
  "apps/server/src/cli/browser.ts": { tokens: EVERY_TOKEN },
  "apps/server/src/cloud/bootService.ts": { tokens: EVERY_TOKEN },
  "apps/server/src/http.ts": { tokens: EVERY_TOKEN },
  "apps/server/src/httpCors.ts": { tokens: EVERY_TOKEN },
  "apps/server/src/os-jank.ts": { tokens: EVERY_TOKEN },
  // Linux SnapShots install helpers into the user's desktop session. Each takes Lincei's
  // name, so a T3 Code install keeps its own copy: the GNOME extension's folder and D-Bus
  // name, the bus names it answers (the desktop asks as `${appId}.SnapShot`), and the KDE
  // and Hyprland helpers under `~/.local/share`.
  "apps/desktop/gnome-extension/bundle.json": { tokens: GNOME_EXTENSION },
  "apps/desktop/gnome-extension/metadata.json": {
    tokens: [...GNOME_EXTENSION, ...REPOSITORY, ...NAME],
  },
  "apps/desktop/gnome-extension/extension.js": { tokens: GNOME_EXTENSION },
  "apps/desktop/gnome-extension/captureService.js": { tokens: [...BUNDLE_ID, ...NAME] },
  "apps/desktop/gnome-extension/captureFeedback.js": { tokens: NAME },
  "apps/desktop/src/snapShot/LinuxSnapShot.ts": { tokens: [...GNOME_EXTENSION, ...NAME] },
  "apps/desktop/src/snapShot/GnomeCaptureSetup.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/snapShot/KdeSnapShot.ts": { tokens: EVERY_TOKEN },
  "apps/desktop/src/snapShot/HyprlandSnapShot.ts": { tokens: EVERY_TOKEN },
  // What the desktop installs on an SSH host and the server it starts there.
  "packages/ssh/src/tunnel.ts": {
    tokens: HOME,
    exact: [
      // Lincei's archives are not on t3.codes, and its installer is in this repository.
      [
        "Could not download t3 %s from %s. If this host cannot reach it, install t3 %s on it with https://t3.codes/install.sh",
        "Could not download Lincei %s from %s. If this host cannot reach it, install Lincei %s on it with https://raw.githubusercontent.com/hannesill/lincei/main/scripts/install.sh",
      ],
    ],
  },

  // Files that mix identity with names other code depends on.
  "apps/desktop/package.json": {
    exact: [['"productName": "T3 Code (Beta)"', '"productName": "Lincei (Alpha)"']],
  },
  "apps/desktop/scripts/electron-launcher.mjs": {
    exact: [
      ['"T3 Code (Dev)" : "T3 Code (Beta)"', '"Lincei (Dev)" : "Lincei (Alpha)"'],
      ["`com.t3tools.t3code.dev.${", "`studio.lincei.app.dev.${"],
      [': "com.t3tools.t3code";', ': "studio.lincei.app";'],
      ['? ["t3code-dev"] : ["t3code"]', '? ["lincei-dev"] : ["lincei"]'],
      // Lincei's macOS icon for local desktop runs (lincei/macIconCatalog.mjs). These are
      // hooks rather than identity, but a governed file loses anything not written here
      // when a merge takes upstream's side.
      [
        'from "./ensure-electron-runtime.mjs";\n\n',
        [
          'from "./ensure-electron-runtime.mjs";',
          'import { installLinceiMacIconCatalog, linceiMacIconCatalogKey } from "./lincei/macIconCatalog.mjs";',
          "",
          "",
        ].join("\n"),
      ],
      [
        "    appProtocolSchemes: APP_PROTOCOL_SCHEMES,\n  };",
        [
          "    appProtocolSchemes: APP_PROTOCOL_SCHEMES,",
          "    linceiIconCatalog: linceiMacIconCatalogKey(",
          "      resolveMacLauncherIconPaths(runtimeDir).sourceIconPath,",
          "    ),",
          "  };",
        ].join("\n"),
      ],
      [
        "  patchHelperBundleInfoPlists(targetAppBundlePath);\n  if (isDevelopment) {",
        [
          "  patchHelperBundleInfoPlists(targetAppBundlePath);",
          "  installLinceiMacIconCatalog(",
          "    resolveMacLauncherIconPaths(runtimeDir).sourceIconPath,",
          "    targetAppBundlePath,",
          "    setPlistString,",
          "  );",
          "  if (isDevelopment) {",
        ].join("\n"),
      ],
    ],
  },
  // Telemetry stays off unless a Lincei analytics project is configured, and
  // upstream's project never receives Lincei usage.
  "apps/server/src/telemetry/AnalyticsService.ts": {
    exact: [
      [
        [
          '  ingestKey: Config.String("T3CODE_TELEMETRY_KEY").pipe(',
          '    Config.withDefault("phc_XOWci4oZP4VvLiEyrFqkFjP4CZn55mjYYBMREK5Wd6m"),',
          "  ),",
        ].join("\n"),
        '  ingestKey: Config.String("T3CODE_TELEMETRY_KEY").pipe(Config.withDefault("")),',
      ],
      // Without a key nothing is sent, even with T3CODE_TELEMETRY_ENABLED set: the default
      // ingest host is upstream's.
      [
        "    if (!enabledAtStartup || !policyAllows || isDoNotTrackSet(hostEnvironment))\n",
        [
          "    if (",
          '      telemetryConfig.ingestKey === "" ||',
          "      !enabledAtStartup ||",
          "      !policyAllows ||",
          "      isDoNotTrackSet(hostEnvironment)",
          "    )",
          "",
        ].join("\n"),
      ],
    ],
  },
  // How `t3 update` tells a server the boot service runs from one started by hand. The unit
  // is named in bootService.ts.
  "apps/server/src/cli/update.ts": {
    tokens: REPOSITORY,
    exact: [
      ['cgroup.value.includes("/t3code.service")', 'cgroup.value.includes("/lincei.service")'],
    ],
  },
  // The Windows boot service: the task bootService.ts registers and the folder it writes the
  // task's XML to, which the launcher reads back.
  "apps/server/src/serviceLauncher.ts": { tokens: SLUG },
  // The runtime the desktop app installs into a WSL distro, under Lincei's home there.
  "apps/desktop/src/wsl/DesktopWslEnvironment.ts": { tokens: [...SLUG, ...HOME] },
  // Where an administrator's managed policy is read from, and the templates Lincei writes for
  // one, so a policy deployed for T3 Code never governs Lincei or the other way round.
  "packages/shared/src/managedPolicyFile.ts": {
    tokens: [...BUNDLE_ID, ...NAME, ...POLICY],
    exact: [
      [
        '"/Library/Application Support/T3Code/policy.json"',
        '"/Library/Application Support/Lincei/policy.json"',
      ],
      [
        '"C:\\\\Program Files\\\\T3Code\\\\policy.json"',
        '"C:\\\\Program Files\\\\Lincei\\\\policy.json"',
      ],
      ['"/etc/t3code/policy.json"', '"/etc/lincei/policy.json"'],
    ],
  },
  "apps/server/src/policy/policyTemplates.ts": { tokens: [...BUNDLE_ID, ...NAME] },
  // Pairing links that reach the desktop app arrive on its own scheme. The link it shows
  // keeps `t3code://pair`, the one T3 Code's mobile app scans (README).
  "packages/shared/src/remote.ts": {
    exact: [
      [
        "const APP_LINK_PROTOCOL = /^t3code(?:-[a-z]+)?:$/;",
        "const APP_LINK_PROTOCOL = /^(?:t3code|lincei)(?:-[a-z]+)?:$/;",
      ],
    ],
  },
  // Where the desktop app sends someone for a release: its download button and the page shown
  // when it cannot start.
  "apps/web/src/components/desktopUpdate.logic.ts": {
    exact: [
      [
        'const DEFAULT_DESKTOP_RELEASE_REPOSITORY = "pingdotgg/t3code";',
        'const DEFAULT_DESKTOP_RELEASE_REPOSITORY = "hannesill/lincei";',
      ],
    ],
  },
  "apps/desktop/src/app/DesktopStartupRecovery.ts": { tokens: [...REPOSITORY, ...NAME] },
  "apps/web/src/lib/bootError.ts": {
    exact: [
      [
        'const DOWNLOAD_URL = "https://t3.codes/download";',
        'const DOWNLOAD_URL = "https://github.com/hannesill/lincei/releases/latest";',
      ],
      [
        'const ISSUE_URL = "https://github.com/pingdotgg/t3code/issues/new";',
        'const ISSUE_URL = "https://github.com/hannesill/lincei/issues/new";',
      ],
    ],
  },
  "apps/web/src/components/GitHubStarPrompt.tsx": {
    exact: [['const REPOSITORY = "pingdotgg/t3code";', 'const REPOSITORY = "hannesill/lincei";']],
  },
  // Commands a server prints for installing the CLI on another machine.
  "apps/server/src/cli/install.ts": {
    exact: [
      [
        '"curl -fsSL https://t3.codes/install.sh | sh"',
        '"curl -fsSL https://raw.githubusercontent.com/hannesill/lincei/main/scripts/install.sh | sh"',
      ],
    ],
  },
  "apps/server/src/cloud/servicePreflight.ts": {
    exact: [
      [
        "curl -fsSL https://t3.codes/install.sh | T3CODE_VERSION=${version} sh",
        "curl -fsSL https://raw.githubusercontent.com/hannesill/lincei/main/scripts/install.sh | T3CODE_VERSION=${version} sh",
      ],
    ],
  },
  "packages/shared/src/codexAuthHandoff.ts": { tokens: [...SCHEME, ...SLUG] },
  "packages/shared/src/providerAuthReturnUrl.ts": { tokens: SCHEME },
  "packages/shared/src/promptLinks.ts": {
    exact: [
      [
        "const APP_SCHEME = /^t3code(?:-[a-z]+)?:$/;",
        "const APP_SCHEME = /^lincei(?:-[a-z]+)?:$/;",
      ],
      ['scheme = "t3code"): string {', 'scheme = "lincei"): string {'],
    ],
  },
  "packages/shared/src/cliRelease.ts": {
    exact: [
      [
        'CLI_RELEASE_REPOSITORY = "pingdotgg/t3code"',
        'CLI_RELEASE_REPOSITORY = "hannesill/lincei"',
      ],
    ],
  },
};
