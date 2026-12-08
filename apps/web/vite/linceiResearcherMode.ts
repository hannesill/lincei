import type { HtmlTagDescriptor } from "vite-plus";

import {
  TECHIE_ATTRIBUTE,
  TECHIE_ATTRIBUTE_ON,
  TECHIE_STORAGE_KEY,
} from "../src/lincei/mode/attribute.ts";

import { HIDDEN_SETTINGS_UNLESS_TECHIE } from "./linceiResearcherModeSettings.ts";

/**
 * A developer control that is hidden unless Techie mode is on.
 *
 * Upstream has few test ids, so most selectors lean on an aria-label or a
 * data attribute that upstream may reword. `anchors` is the source text each
 * selector depends on: `node scripts/lincei/identity.ts check` fails when one
 * is gone. At run time a selector that no longer matches hides nothing, so a
 * broken rule means the control reappears, never that something else
 * disappears.
 */
export interface HiddenControl {
  readonly what: string;
  readonly selector: string;
  readonly anchors: ReadonlyArray<{ readonly file: string; readonly text: string }>;
}

export const HIDDEN_UNLESS_TECHIE: ReadonlyArray<HiddenControl> = [
  {
    what: "Header: thread details toggle",
    selector: "[data-thread-panel-toggle]",
    anchors: [
      {
        file: "apps/web/src/components/chat/PanelLayoutControls.tsx",
        text: "data-thread-panel-toggle",
      },
    ],
  },
  {
    what: "Header: terminal toggle",
    selector:
      '[data-panel-layout-controls] span:has(> button[aria-label="Toggle terminal drawer"])',
    anchors: [
      {
        file: "apps/web/src/components/chat/PanelLayoutControls.tsx",
        text: "aria-label={gt`Toggle terminal drawer`}",
      },
      {
        file: "apps/web/src/components/chat/PanelLayoutControls.tsx",
        text: "data-panel-layout-controls",
      },
    ],
  },
  {
    what: "Thread details card: git, editors, project scripts",
    selector: "[data-thread-details-panel]",
    anchors: [
      {
        file: "apps/web/src/components/chat/ThreadDetailsCard.tsx",
        text: 'data-thread-details-panel="inline"',
      },
      {
        file: "apps/web/src/components/chat/ThreadDetailsCard.tsx",
        text: 'data-thread-details-panel="popover"',
      },
    ],
  },
  {
    what: "Open in editor picker",
    selector: '[role="group"][aria-label="Open in editor"]',
    anchors: [
      {
        file: "apps/web/src/components/chat/OpenInPicker.tsx",
        text: "aria-label={gt`Open in editor`}",
      },
    ],
  },
  {
    what: "Composer: runtime mode (access) control",
    selector: '[data-resting-block="mode"]',
    anchors: [
      {
        file: "apps/web/src/components/chat/ComposerControlsBar.tsx",
        text: "data-resting-block={def.id}",
      },
      { file: "apps/web/src/components/chat/ComposerControlsBar.tsx", text: 'id: "mode",' },
    ],
  },
  {
    what: "Composer: overflow menu while it only holds the runtime mode",
    selector: '[data-resting-controls-overflow]:has(> [data-composer-shortcut="composer.mode"])',
    anchors: [
      {
        file: "apps/web/src/components/chat/ComposerControlsBar.tsx",
        text: "data-resting-controls-overflow",
      },
      {
        file: "apps/web/src/components/chat/CompactComposerControlsMenu.tsx",
        text: 'data-composer-shortcut={props.showPermissions ? "composer.mode" : undefined}',
      },
    ],
  },
  {
    what: "Composer: permissions in the model picker's footer",
    selector: "[data-composer-permissions-trigger]",
    anchors: [
      {
        file: "apps/web/src/components/chat/ComposerModelEffort.tsx",
        text: "data-composer-permissions-trigger",
      },
    ],
  },
  {
    what: "Composer strip: a new thread's permissions",
    selector: '[data-composer-context-control][aria-label^="Permissions: "]',
    anchors: [
      {
        file: "apps/web/src/components/ComposerContextPermissions.tsx",
        text: "aria-label={gt`Permissions: ${{ label }}`}",
      },
      {
        file: "apps/web/src/components/ComposerContextPermissions.tsx",
        text: "data-composer-context-control",
      },
    ],
  },
  {
    what: "Composer: provider slash commands",
    selector: '[data-composer-item-id^="provider-slash-command:"]',
    anchors: [
      {
        file: "apps/web/src/components/chat/useComposerMenuItems.ts",
        text: "id: `provider-slash-command:${selectedProvider}:${command.name}`",
      },
      {
        file: "apps/web/src/components/chat/ComposerCommandMenu.tsx",
        text: "data-composer-item-id={props.item.id}",
      },
    ],
  },
  {
    what: "Composer: pull requests in the # menu",
    selector: '[data-composer-item-id^="pull-request:"]',
    anchors: [
      {
        file: "apps/web/src/components/chat/ComposerCommandMenu.tsx",
        text: "data-composer-item-id={props.item.id}",
      },
    ],
  },
  {
    what: "Timeline: run a code block in the terminal",
    selector: 'button[aria-label="Run in terminal"]',
    anchors: [
      {
        file: "apps/web/src/components/chat/MarkdownCodeBlock.tsx",
        text: "aria-label={gt`Run in terminal`}",
      },
    ],
  },
  {
    what: "Timeline: open diff from a file-edit row",
    selector: '[data-v2-item-inspector="file_change"] button',
    anchors: [
      {
        file: "apps/web/src/components/chat/V2ItemInspector.tsx",
        text: "data-v2-item-inspector={item.type}",
      },
    ],
  },
  {
    what: "Composer banner: branch changed",
    selector: '[data-composer-banner-stack]:has(button[aria-label="Dismiss branch change notice"])',
    anchors: [
      {
        file: "apps/web/src/components/chat/ComposerBannerStack.tsx",
        text: 'data-composer-banner-stack="true"',
      },
      {
        file: "apps/web/src/components/chat/ThreadActivityBanners.tsx",
        text: 'msg("Dismiss branch change notice")',
      },
    ],
  },
  {
    what: "Timeline: worktree setup card",
    selector: '[data-timeline-row-kind="worktree-setup"]',
    anchors: [
      {
        file: "apps/web/src/components/chat/MessagesTimeline.tsx",
        text: "data-timeline-row-kind={row.kind}",
      },
    ],
  },
  {
    what: "Right panel: unavailable entries of the + menu",
    selector: '[data-slot="menu-item"][aria-keyshortcuts][data-disabled]',
    anchors: [{ file: "apps/web/src/components/RightPanelTabs.tsx", text: "aria-keyshortcuts" }],
  },
  {
    what: "Right panel: unavailable rows of the empty-panel launcher",
    selector: '[data-surface-launcher-keys] [aria-disabled="true"]',
    anchors: [
      { file: "apps/web/src/components/RightPanelTabs.tsx", text: "data-surface-launcher-keys=" },
    ],
  },
  {
    what: "Right panel: body of a diff tab left open",
    selector: '[data-right-panel-surface-content]:has(button[aria-label^="Diff scope: "])',
    anchors: [
      {
        file: "apps/web/src/components/RightPanelTabs.tsx",
        text: "data-right-panel-surface-content",
      },
      {
        file: "apps/web/src/components/DiffPanel.tsx",
        text: "aria-label={gt`Diff scope: ${{ scope: selectedScopeLabel }}`}",
      },
    ],
  },
  {
    what: "Right panel: body of a terminal tab left open",
    selector: 'aside[data-thread-terminal-drawer][data-terminal-owner="right-panel"]',
    anchors: [
      {
        file: "apps/web/src/components/ThreadTerminalDrawer.tsx",
        text: 'data-terminal-owner={isPanel ? "right-panel" : "drawer"}',
      },
    ],
  },
  {
    what: "Terminal drawer",
    selector: 'aside[data-thread-terminal-drawer][data-terminal-owner="drawer"]',
    anchors: [
      {
        file: "apps/web/src/components/ThreadTerminalDrawer.tsx",
        text: 'data-terminal-owner={isPanel ? "right-panel" : "drawer"}',
      },
    ],
  },
  {
    what: "Browser: preview menu (DevTools, hard reload, device toolbar, cache)",
    selector: 'button[aria-label="Preview menu"]',
    anchors: [
      {
        file: "apps/web/src/components/preview/PreviewMoreMenu.tsx",
        text: "aria-label={gt`Preview menu`}",
      },
    ],
  },
  {
    what: "Browser: device toolbar",
    selector: "[data-browser-device-toolbar]",
    anchors: [
      {
        file: "apps/web/src/browser/BrowserDeviceToolbar.tsx",
        text: "data-browser-device-toolbar",
      },
    ],
  },
  {
    what: "Browser: viewport resize rails",
    selector: 'button[aria-label^="Resize browser viewport from"]',
    anchors: [
      {
        file: "apps/web/src/browser/BrowserViewportResizeHandles.tsx",
        text: "label={gt`Resize browser viewport from left edge`}",
      },
    ],
  },
  {
    what: "Sidebar: Pull requests",
    selector:
      '[data-app-sidebar] li[data-sidebar="menu-item"]:has(> button[aria-label="Pull requests"])',
    anchors: [
      {
        file: "apps/web/src/components/sidebar/SidebarChrome.tsx",
        text: "label={gt`Pull requests`}",
      },
      { file: "apps/web/src/components/AppSidebarLayout.tsx", text: 'data-app-sidebar=""' },
    ],
  },
  {
    what: "Sidebar: Issues",
    selector: '[data-app-sidebar] li[data-sidebar="menu-item"]:has(> button[aria-label="Issues"])',
    anchors: [
      {
        file: "apps/web/src/components/sidebar/SidebarChrome.tsx",
        text: 'label={gt({ context: "sidebar link to the list of issues" })`Issues`}',
      },
      { file: "apps/web/src/components/AppSidebarLayout.tsx", text: 'data-app-sidebar=""' },
    ],
  },
  {
    what: "Sidebar: worktree icon on a thread row",
    selector: '[data-testid^="thread-worktree-"]',
    anchors: [
      {
        file: "apps/web/src/components/ThreadStatusIndicators.tsx",
        text: "data-testid={`thread-worktree-${thread.id}`}",
      },
    ],
  },
  {
    what: "Sidebar: worktree label on a thread row",
    selector: 'span[role="img"][aria-label^="Worktree: "]',
    anchors: [
      {
        file: "apps/web/src/components/ThreadStatusIndicators.tsx",
        text: "gt`Worktree: ${{ path: displayPath }}`",
      },
    ],
  },
  {
    // Closing the right panel turns its browser tab into a small floating
    // window over the conversation. For a researcher that tab is the research
    // board, which the board button brings back; hidden, upstream parks the
    // page off screen instead of painting it.
    what: "Floating mini browser shown when the right panel is closed",
    selector: "[data-preview-mini-player]",
    anchors: [
      {
        file: "apps/web/src/components/preview/ThreadPreviewMiniPlayer.tsx",
        text: "data-preview-mini-player={sourceKey}",
      },
    ],
  },
  {
    // The research board is a page Lincei opens for the researcher, not one they
    // browse: an address, back and forward, and capture tools only frame it.
    // Recognised by its address: Vitrine names its board `vitrine.localhost`
    // (`_DISPLAY_HOST` in vitrine/server.py) and serves it on ports 7741 to 7750
    // (`_MAX_PORT`). Other pages keep their bar.
    what: "Browser: the address bar while the tab shows a research board",
    selector:
      "form[data-surface-subheader]:has([data-preview-url-input]:is(" +
      '[value^="http://vitrine.localhost:774"], [value^="http://vitrine.localhost:7750/"]))',
    anchors: [
      {
        file: "apps/web/src/components/preview/PreviewChromeRow.tsx",
        text: "data-surface-subheader",
      },
      {
        file: "apps/web/src/components/preview/PreviewChromeRow.tsx",
        text: "value={inputFocused ? draft : url}",
      },
      {
        file: "apps/web/src/components/preview/PreviewChromeRow.tsx",
        text: "data-preview-url-input",
      },
    ],
  },
  {
    // The way into the floating mini browser from the tab's own toolbar.
    what: "Browser: float the tab over the chat",
    selector: 'button[aria-label="Float preview over chat"]',
    anchors: [
      {
        file: "apps/web/src/components/preview/PreviewChromeRow.tsx",
        text: "gt`Float preview over chat`",
      },
    ],
  },
  {
    what: "Settings: show the floating mini browser when an agent opens a page",
    selector: "#browser-auto-show-floating-preview",
    anchors: [
      {
        file: "apps/web/src/components/settings/settingsSearch.ts",
        text: 'id: "browser-auto-show-floating-preview",',
      },
    ],
  },
  {
    what: "Sidebar: terminal-running icon",
    selector: '[data-testid^="sidebar-terminal-status-"]',
    anchors: [
      {
        file: "apps/web/src/components/ThreadStatusIndicators.tsx",
        text: "data-testid={`sidebar-terminal-status-${threadRef.threadId}`}",
      },
    ],
  },
  {
    what: "Sidebar: pull request badge",
    selector: '[data-app-sidebar] a[target="_blank"]',
    anchors: [
      { file: "apps/web/src/components/AppSidebarLayout.tsx", text: 'data-app-sidebar=""' },
    ],
  },
  ...HIDDEN_SETTINGS_UNLESS_TECHIE,
];

const RESEARCHER_ROOT = `html:not([${TECHIE_ATTRIBUTE}="${TECHIE_ATTRIBUTE_ON}"])`;

/** One rule per control, outside any cascade layer so it wins over upstream's layered styles. */
export function researcherModeStylesheet(
  controls: ReadonlyArray<HiddenControl> = HIDDEN_UNLESS_TECHIE,
): string {
  return controls
    .map(
      (control) =>
        `/* ${control.what} */\n${RESEARCHER_ROOT} ${control.selector} { display: none !important; }`,
    )
    .join("\n");
}

/** Sets the root attribute from the cached mode before anything paints. */
const BOOT_SCRIPT = `try{if(localStorage.getItem(${JSON.stringify(TECHIE_STORAGE_KEY)})===${JSON.stringify(TECHIE_ATTRIBUTE_ON)})document.documentElement.setAttribute(${JSON.stringify(TECHIE_ATTRIBUTE)},${JSON.stringify(TECHIE_ATTRIBUTE_ON)})}catch{}`;

export function researcherModeHeadTags(): Array<HtmlTagDescriptor> {
  return [
    { tag: "script", children: BOOT_SCRIPT, injectTo: "head-prepend" },
    {
      tag: "style",
      attrs: { id: "lincei-researcher-mode" },
      children: researcherModeStylesheet(),
      injectTo: "head",
    },
  ];
}
