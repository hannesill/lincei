import { type Rules, REPOSITORY, NAME, HOME, COPYRIGHT } from "./tokens.ts";

/** How Lincei is built, started in development, and installed. */
export const BUILD_FILES: Readonly<Record<string, Rules>> = {
  "scripts/build-desktop-artifact.ts": {
    exact: [
      ['DESKTOP_APP_ID = "com.t3tools.t3code"', 'DESKTOP_APP_ID = "studio.lincei.app"'],
      ['? "T3 Code (Nightly)"', '? "Lincei (Nightly)"'],
      [
        '(desktopPackageJson.productName ?? "T3 Code")',
        '(desktopPackageJson.productName ?? "Lincei")',
      ],
      ['artifactName: "T3-Code-${version}', 'artifactName: "Lincei-${version}'],
      ['"T3 Code captures the active window', '"Lincei captures the active window'],
      [
        '"T3 Code connects to devices on your local network',
        '"Lincei connects to devices on your local network',
      ],
      ['name: "T3 Code",', 'name: "Lincei",'],
      ['schemes: ["t3code", "t3code-dev"]', 'schemes: ["lincei", "lincei-dev"]'],
      ['executableName: "t3code"', 'executableName: "lincei"'],
      ['StartupWMClass: "com.t3tools.T3Code"', 'StartupWMClass: "studio.lincei.Lincei"'],
      // The packaged app's own package.json. Electron derives the keychain
      // entry that encrypts saved secrets from this name ("<name> Safe
      // Storage"), so sharing it would have Lincei ask for T3 Code's entry.
      [
        '    name: "t3code",\n    version: appVersion,',
        '    name: "lincei",\n    version: appVersion,',
      ],
      [
        '"T3 Code is an open-source desktop app for coding agents. Work with your existing agent subscriptions, review code changes, and run commands in your projects. Connect from desktop, web, or mobile to continue working remotely."',
        '"Lincei is an agentic clinical research environment. Direct coding agents at clinical datasets, stay in the loop while they work, and review what they produce as research cards."',
      ],
      ['homepage: "https://t3.codes",', 'homepage: "https://github.com/hannesill/lincei",'],
      ['author: "T3 Tools",', 'author: "Lincei",'],
      // electron-builder's default copyright is "Copyright © <year> <author>", which would
      // put Lincei's name on T3 Tools' code in Finder and in Windows' file properties.
      [
        "    appId: DESKTOP_APP_ID,\n    productName: resolveDesktopProductName(version),",
        [
          "    appId: DESKTOP_APP_ID,",
          `    copyright: "${COPYRIGHT}",`,
          "    productName: resolveDesktopProductName(version),",
        ].join("\n"),
      ],
      // Upstream only ships signed builds. A build without a Developer ID is
      // signed ad hoc instead of not at all: Apple Silicon reports a bundle
      // with no valid signature as "damaged", which the user cannot override.
      [
        '...(signed ? { sign: path.join(repoRoot, "scripts/sign-macos.ts") } : {}),',
        [
          "...(signed",
          '        ? { sign: path.join(repoRoot, "scripts/sign-macos.ts") }',
          '        : { identity: "-", hardenedRuntime: false }),',
        ].join("\n"),
      ],
      // The release build's macOS icon (lincei/macIcon.ts), a hook kept here for the same
      // reason as the launcher's.
      [
        'from "./apply-web-brand-assets.ts";\nimport {',
        [
          'from "./apply-web-brand-assets.ts";',
          'import * as LinceiMacIcon from "./lincei/macIcon.ts";',
          "import {",
        ].join("\n"),
      ],
      [
        "  };\n\n  const stagePackageJsonString = yield* encodeJsonString(stagePackageJson);",
        [
          "  };",
          "",
          "  yield* LinceiMacIcon.addLinceiMacIcon(",
          "    options.platform,",
          "    stagePackageJson.build,",
          "    path.join(repoRoot, iconAssets.macIconPng),",
          "    stageProdResourcesDir,",
          "  );",
          "  const stagePackageJsonString = yield* encodeJsonString(stagePackageJson);",
        ].join("\n"),
      ],
    ],
  },
  "scripts/dev-runner.ts": {
    exact: [['path.join(NodeOS.homedir(), ".t3")', 'path.join(NodeOS.homedir(), ".lincei")']],
  },
  // The installer for running Lincei in a browser (README). It installs the
  // server archive of a Lincei release and names the command `lincei`, so it
  // never takes the place of a T3 Code `t3` on the same machine; `update` and
  // `uninstall` follow whatever name the command was started by. The archive
  // and its executable keep upstream's `t3` names, which the SSH runtime
  // installer and `t3 update` derive from `cliRelease.ts`. Exact rules see the
  // text after the tokens are rewritten.
  "scripts/install.sh": {
    tokens: [...REPOSITORY, ...NAME, ...HOME],
    exact: [
      [
        "curl -fsSL https://t3.codes/install.sh | sh",
        "curl -fsSL https://raw.githubusercontent.com/hannesill/lincei/main/scripts/install.sh | sh",
      ],
      ["where the `t3` command goes", "where the `lincei` command goes"],
      [`printf '\\nt3 install: %s\\n'`, `printf '\\nlincei install: %s\\n'`],
      [
        [
          "  printf '  %s\\n' '██████████ ████████ ' >&2",
          "  printf '  %s\\n' '    ███       ▄██▀       Lincei' >&2",
          `  printf '  %s%s     %sCLI installer%s\\n' '    ███       ████▄ ' "$reset" "$muted" "$reset$bold" >&2`,
          "  printf '  %s\\n' '    ███    ▄     ███' >&2",
          "  printf '  %s\\n' '    ███    ███████▀ ' >&2",
        ].join("\n"),
        `  printf '  %s%s  %sinstaller%s\\n' 'Lincei' "$reset" "$muted" "$reset$bold" >&2`,
      ],
      [
        'fail "unsupported operating system $(uname -s); use the desktop app or npm"',
        'fail "unsupported operating system $(uname -s); use the desktop app"',
      ],
      [
        'fail "t3 ${version} has no release archive for ${platform}-${arch}; releases before the self-contained CLI can only be installed with \\`npm install -g t3@${version}\\`"',
        'fail "Lincei ${version} has no release archive for ${platform}-${arch}"',
      ],
      [
        'fail "there is no t3 CLI for Intel Macs. Install the desktop app from https://t3.codes/download, or run a server from source: https://github.com/${repo}/blob/main/docs/user/install.md#intel-macs"',
        'fail "there is no lincei command for Intel Macs; use the desktop app from https://github.com/${repo}/releases"',
      ],
      ['step "Setting up the t3 command..."', 'step "Setting up the lincei command..."'],
      // The launcher it writes, and the checks that it replaces only its own.
      ["${bin_dir}/t3", "${bin_dir}/lincei"],
      ['mktemp "${bin_dir}/.t3.XXXXXX"', 'mktemp "${bin_dir}/.lincei.XXXXXX"'],
      [
        'launcher="$(CDPATH=\'\' cd -P -- "$bin_dir" && pwd)/t3"',
        'launcher="$(CDPATH=\'\' cd -P -- "$bin_dir" && pwd)/lincei"',
      ],
      ['fail "another t3 is already at', 'fail "another lincei is already at'],
      ['first_t3="$(command -v t3 2>/dev/null', 'first_t3="$(command -v lincei 2>/dev/null'],
      ['"  Another t3 at %s runs first', '"  Another lincei at %s runs first'],
      // `t3 up` shares the server through T3 Connect, which Lincei leaves off (README).
      [
        `printf '  Run %st3%s to use Lincei here, or %st3 up%s to use it from your other devices.\\n\\n' "$bold" "$reset" "$bold" "$reset"`,
        `printf '  Run %slincei%s to use Lincei here.\\n\\n' "$bold" "$reset"`,
      ],
      ["Then open a new terminal and run %st3%s.", "Then open a new terminal and run %slincei%s."],
      ["then run %st3%s.", "then run %slincei%s."],
    ],
  },
};
