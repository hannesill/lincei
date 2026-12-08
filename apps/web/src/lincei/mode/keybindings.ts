import type { ServerConfig } from "@t3tools/contracts";
import { Atom } from "effect/reactivity";

import { withoutTechieKeybindings } from "./researcherFilters";
import { techieModeAtom } from "./techieMode";

/**
 * The shortcuts that are live in the current mode. Upstream's keybindings atom
 * (state/server.ts) is wrapped in this one, so a shortcut to a hidden surface
 * is not registered at all in researcher mode, and labels that show a shortcut
 * lose it with the rule.
 */
export function linceiKeybindingsAtom(
  rules: Atom.Atom<ServerConfig["keybindings"]>,
): Atom.Atom<ServerConfig["keybindings"]> {
  return Atom.make((get) =>
    get(techieModeAtom) ? get(rules) : withoutTechieKeybindings(get(rules)),
  );
}
