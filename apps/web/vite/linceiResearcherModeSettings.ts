import type { HiddenControl } from "./linceiResearcherMode.ts";

/** Settings rows and pages that only a developer needs; see HiddenControl. */
export const HIDDEN_SETTINGS_UNLESS_TECHIE: ReadonlyArray<HiddenControl> = [
  {
    what: "Settings: Permissions default",
    selector: "#default-permissions",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "default-permissions",',
      },
    ],
  },
  {
    what: "Settings: Workspace: checkout or worktree",
    selector: "#new-threads",
    anchors: [
      { file: "apps/web/src/components/settings/settingsSearch.ts", text: 'id: "new-threads",' },
    ],
  },
  {
    what: "Settings: Worktree submodules",
    selector: "#worktree-submodules",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "worktree-submodules",',
      },
    ],
  },
  {
    what: "Settings: Project grouping by repository",
    selector: "#project-grouping",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "project-grouping",',
      },
    ],
  },
  {
    what: "Settings: Auto-settle merged threads",
    selector: "#auto-settle-merged-threads",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "auto-settle-merged-threads",',
      },
    ],
  },
  {
    what: "Settings: Diff: hide whitespace changes",
    selector: "#hide-whitespace-changes",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "hide-whitespace-changes",',
      },
    ],
  },
  {
    what: "Settings: Diff: default file state",
    selector: "#default-diff-file-state",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "default-diff-file-state",',
      },
    ],
  },
  {
    what: "Settings: Diff layout",
    selector: "#diff-layout",
    anchors: [
      { file: "apps/web/src/components/settings/settingsSearch.ts", text: 'id: "diff-layout",' },
    ],
  },
  {
    what: "Settings: Proactive panels",
    selector: "#proactive-panels",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "proactive-panels",',
      },
    ],
  },
  {
    what: "Settings: Background activity",
    selector: "#background-activity",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "background-activity",',
      },
    ],
  },
  {
    what: "Settings: Start worktrees from origin",
    selector: "#start-from-origin",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "start-from-origin",',
      },
    ],
  },
  {
    what: "Settings: t3 command",
    selector: "#cli-command",
    anchors: [
      { file: "apps/web/src/components/settings/settingsSearch.ts", text: 'id: "cli-command",' },
    ],
  },
  {
    what: "Settings: Diagnostics",
    selector: "#diagnostics-section",
    anchors: [
      { file: "apps/web/src/components/settings/settingsSearch.ts", text: 'id: "diagnostics",' },
      {
        file: "apps/web/src/components/settings/SettingsPanels.tsx",
        text: '<SettingsSection id="diagnostics-section"',
      },
    ],
  },
  {
    what: "Settings: Maintenance, storage cleanup and database size",
    selector: ":is(#storage-artifacts, #storage-database)",
    anchors: [
      {
        file: "apps/web/src/components/settings/StorageSettings.tsx",
        text: '<SettingsSection id="storage-artifacts"',
      },
      {
        file: "apps/web/src/components/settings/DatabaseStorageNotice.tsx",
        text: '<SettingsSection id="storage-database"',
      },
    ],
  },
  {
    what: "Settings: Diff colors",
    selector: "#diff-color-scheme",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "diff-color-scheme",',
      },
    ],
  },
  {
    what: "Settings: Branch and worktree controls under the composer",
    selector: "#composer-context",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "composer-context",',
      },
    ],
  },
  {
    what: "Settings: Terminal font",
    selector: "#terminal-font",
    anchors: [
      { file: "apps/web/src/components/settings/settingsSearch.ts", text: 'id: "terminal-font",' },
    ],
  },
  {
    what: "Settings: Usage providers",
    selector: "#usage-providers",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "usage-providers",',
      },
    ],
  },
  {
    what: "Settings: Provider health check interval",
    selector: "#provider-health-check-interval",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "provider-health-check-interval",',
      },
    ],
  },
  {
    what: "Settings: Browser profiles",
    selector: "#browser-profiles",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "browser-profiles",',
      },
    ],
  },
  {
    what: "Settings: Browser viewport (device toolbar)",
    selector: "#browser-default-viewport",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "browser-default-viewport",',
      },
    ],
  },
  {
    what: "Settings: Browser recording frame rate",
    selector: "#browser-recording-frame-rate",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "browser-recording-frame-rate",',
      },
    ],
  },
  {
    what: "Settings: Browser recording key presses",
    selector: "#browser-recording-key-presses",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "browser-recording-key-presses",',
      },
    ],
  },
  {
    what: "Settings: Browser recording mouse presses",
    selector: "#browser-recording-mouse-presses",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "browser-recording-mouse-presses",',
      },
    ],
  },
  {
    what: "Settings: Device hub",
    selector: "#device-hub",
    anchors: [
      { file: "apps/web/src/components/settings/settingsSearch.ts", text: 'id: "device-hub",' },
    ],
  },
  {
    what: "Settings: Device sources (simulators, device hosts)",
    selector: "section#device-sources",
    anchors: [
      {
        file: "apps/web/src/components/settings/DeviceSourcesSettings.tsx",
        text: '<SettingsSection id="device-sources"',
      },
    ],
  },
  {
    what: "Settings: Agent device access",
    selector: "#agent-device-access",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "agent-device-access",',
      },
    ],
  },
  {
    what: "Settings: Simlock device hosts (Labs)",
    selector: "#simlock-hosts",
    anchors: [
      { file: "apps/web/src/components/settings/settingsSearch.ts", text: 'id: "simlock-hosts",' },
    ],
  },
  {
    what: "Settings: Project actions (shell commands)",
    selector: "#project-actions",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "project-actions",',
      },
    ],
  },
  {
    what: "Settings: device sections",
    selector: "section#devices",
    anchors: [
      { file: "apps/web/src/components/settings/IntegrationsSettings.tsx", text: 'id="devices"' },
    ],
  },
  {
    what: "Settings: provider runtime (binary path, config directory, launch arguments)",
    selector: '[id^="provider-instance-"][id$="-runtime"]',
    anchors: [
      {
        file: "apps/web/src/components/settings/ProviderInstanceCard.tsx",
        text: "id={`provider-instance-${instanceId}-runtime`}",
      },
    ],
  },
  {
    what: "Settings: project and environment scope sentence",
    selector: 'p:has([aria-label^="Project scope:"])',
    anchors: [
      {
        file: "apps/web/src/components/settings/SettingsScopeSentence.tsx",
        text: "ariaLabel={gt`Project scope`}",
      },
    ],
  },
];
