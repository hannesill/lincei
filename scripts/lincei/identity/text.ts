import { type Rules, NAME, COPYRIGHT } from "./tokens.ts";

/** What a researcher reads that names the product, makes a claim, or carries a notice. */
export const TEXT_FILES: Readonly<Record<string, Rules>> = {
  // Text a researcher reads that the web build's display-name rewrite cannot
  // reach, because the server and the desktop shell are built separately: the
  // page shown after signing in with ChatGPT, the macOS permission helper, the
  // launcher's own messages, provider status, and the README of a new project.
  "apps/server/src/provider/CodexAuthCallbackPage.ts": { tokens: NAME },
  "apps/server/src/speech/http.ts": { tokens: NAME },
  "apps/desktop/src/permissions/MacPermissionHelper.ts": { tokens: NAME },
  "apps/desktop/src/app/DesktopCliShim.ts": { tokens: NAME },
  // An agent that is not signed in. The wizard and Settings show this beside
  // their own Sign in button, so the sentence says what to do there instead of
  // naming a command to type.
  "apps/server/src/provider/ClaudeProvider.ts": {
    exact: [
      ['"Claude is disabled in T3 Code settings."', '"Claude is disabled in Lincei settings."'],
      [
        '"Claude Code is not signed in. Sign in to Claude Code in this provider\'s settings, or run `claude auth login`, then try again."',
        '"Sign in with your Claude account to use it."',
      ],
    ],
  },
  "apps/server/src/provider/CodexProvider.ts": {
    exact: [
      ['"Codex is disabled in T3 Code settings."', '"Codex is disabled in Lincei settings."'],
      [
        '"Codex CLI is not signed in. Sign in from Codex\'s provider settings, or run `codex login`."',
        '"Sign in with your ChatGPT account to use it."',
      ],
    ],
  },
  "apps/server/src/project/ManagedProjectFolders.ts": {
    exact: [['"Created in [T3 Code](https://t3.codes)."', '"Created in Lincei."']],
  },

  // What upstream tells users about itself that is false for Lincei: it
  // collects no usage data and has no hosted privacy policy. These are checked
  // here, not left to the display-name rewrite, so that an upstream rewording
  // fails `check` instead of quietly shipping T3 Code's notice under Lincei's name.
  // Triage has an agent file issues in upstream's repository, and agent feedback reaches T3 Code
  // only through the usage data Lincei does not send. Without the capability neither is offered.
  "apps/server/src/environment/ServerEnvironment.ts": {
    exact: [
      ["      triage: true,\n", "      triage: false,\n"],
      ["      agentFeedback: true,\n", "      agentFeedback: false,\n"],
    ],
  },
  "apps/web/src/legalLinks.ts": {
    exact: [['"https://t3.codes/privacy-policy"', '"https://github.com/hannesill/lincei#readme"']],
  },
  "apps/web/src/components/onboarding/WelcomePage.tsx": {
    exact: [
      [
        '          T3 Code collects pseudonymous product usage data to improve the app. To opt out, see the{" "}\n',
        [
          "          Lincei collects no usage data. Agents send what they read, including query results, to",
          '          the model provider you choose. More in the{" "}',
          "",
        ].join("\n"),
      ],
      // Both branches of the notice link to the policy, which for Lincei is its README.
      ["            privacy policy\n", "            README\n"],
    ],
  },
  "apps/web/src/components/settings/SettingsPanels.tsx": {
    exact: [
      // The Techie mode switch, first in Settings, General: a hook, written here because this
      // file is governed and taking upstream's side in a merge drops anything that is not a rule.
      [
        'import { Switch } from "../ui/switch";\nimport { ScopedSwitch }',
        [
          'import { Switch } from "../ui/switch";',
          'import { TechieModeSetting } from "../../lincei/mode/TechieModeSetting";',
          "import { ScopedSwitch }",
        ].join("\n"),
      ],
      [
        '    <SettingsPageContainer>\n      <SettingsSection id="notifications"',
        [
          "    <SettingsPageContainer>",
          "      <TechieModeSetting />",
          '      <SettingsSection id="notifications"',
        ].join("\n"),
      ],
      [
        "gt`How we handle your data, including the pseudonymous product usage data T3 Code collects.`",
        "gt`Lincei collects no usage data. Agents send what they read to your model provider.`",
      ],
      // The credit to T3 Code in Settings, About (lincei/T3CodeCredit.tsx), after the version.
      [
        'import { MobileAppSettingsRow } from "./MobileAppSettingsRow";\nimport {\n  canCheckForUpdate,',
        [
          'import { MobileAppSettingsRow } from "./MobileAppSettingsRow";',
          'import { T3CodeCredit } from "../../lincei/T3CodeCredit";',
          "import {",
          "  canCheckForUpdate,",
        ].join("\n"),
      ],
      [
        "        )}\n        <MobileAppSettingsRow />",
        ["        )}", "        <T3CodeCredit />", "        <MobileAppSettingsRow />"].join("\n"),
      ],
    ],
  },
  // The macOS About window, which also shows in development, where the bundle's own
  // copyright is Electron's.
  "apps/desktop/src/app/DesktopAppIdentity.ts": {
    exact: [
      [
        '      version: Option.getOrElse(commitHash, () => "unknown"),\n    });',
        [
          '      version: Option.getOrElse(commitHash, () => "unknown"),',
          `      copyright: "${COPYRIGHT}",`,
          '      credits: "Built on T3 Code by T3 Tools Inc.",',
          "    });",
        ].join("\n"),
      ],
    ],
  },
  // T3 Code's own MIT notice in Settings, Open source licenses. Upstream leaves itself out as
  // first-party; to Lincei it is the largest third party, and its license asks every copy to
  // carry the notice.
  "third-party-licenses.config.json": {
    exact: [
      [
        '  "customNotices": [\n    {\n      "bundles"',
        [
          '  "customNotices": [',
          "    {",
          '      "name": "T3 Code",',
          '      "license": "MIT",',
          '      "sourceUrl": "https://github.com/pingdotgg/t3code",',
          '      "noticeFiles": ["LICENSE"],',
          '      "bundles": ["desktop", "server", "web"]',
          "    },",
          "    {",
          '      "bundles"',
        ].join("\n"),
      ],
    ],
  },
};
