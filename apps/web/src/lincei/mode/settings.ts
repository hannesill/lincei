import { useMemo } from "react";

import { TECHIE_SETTINGS_PATHS, withoutTechieSettings } from "./researcherFilters";
import { useTechieMode } from "./techieMode";

/**
 * Settings search results for the current mode. The settings sidebar and the
 * command palette both search this list, so a row the stylesheet hides is not
 * offered by either.
 */
export function useLinceiSettingsSearchItems<
  Item extends { readonly id: string; readonly to: string },
>(items: ReadonlyArray<Item>): ReadonlyArray<Item> {
  const techie = useTechieMode();
  return useMemo(() => (techie ? items : withoutTechieSettings(items)), [items, techie]);
}

/** The settings sidebar's groups for the current mode, without a group left empty. */
export function useLinceiSettingsNavGroups<Group extends { readonly paths: ReadonlyArray<string> }>(
  groups: ReadonlyArray<Group>,
): ReadonlyArray<Group> {
  const techie = useTechieMode();
  return useMemo(() => {
    if (techie) return groups;
    return groups
      .map((group) => ({
        ...group,
        paths: group.paths.filter((path) => !TECHIE_SETTINGS_PATHS.has(path)),
      }))
      .filter((group) => group.paths.length > 0);
  }, [groups, techie]);
}
