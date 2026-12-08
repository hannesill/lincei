import { scopedThreadKey } from "@t3tools/client-runtime/environment";

import {
  PanelLayoutControls,
  type PanelLayoutControlsProps,
} from "~/components/chat/PanelLayoutControls";

import { usePrimaryEnvironmentId } from "~/state/environments";
import { previewEnvironment } from "~/state/preview";
import { useAtomCommand } from "~/state/use-atom-command";

import { ImageRequestPrompt } from "./ImageRequestPrompt";
import { useTechieModeSync } from "./mode/techieModeSwitch";
import { ResearchBoardButton, type ResearchBoardTarget } from "./ResearchBoardButton";

/**
 * T3 Code's panel toggles with Lincei's research board button in front of
 * them, and before that, while an agent waits for images, the button to sign
 * in for them. `ChatView` renders this in place of `PanelLayoutControls`, which keeps
 * the change to that upstream file to the tag name and one prop.
 *
 * Being in every thread's header, it is also where a window that has just
 * launched asks the server which mode it is in.
 */
export function LinceiPanelLayoutControls({
  research,
  ...controls
}: PanelLayoutControlsProps & { readonly research: Omit<ResearchBoardTarget, "openPreview"> }) {
  useTechieModeSync(usePrimaryEnvironmentId());
  const openPreview = useAtomCommand(previewEnvironment.open, { reportFailure: false });
  return (
    <>
      <ImageRequestPrompt
        // A thread's requests and its open sign-in stay with that thread.
        key={research.threadRef === null ? "" : scopedThreadKey(research.threadRef)}
        threadRef={research.threadRef}
        phase={research.phase}
      />
      <ResearchBoardButton {...research} openPreview={openPreview} />
      <PanelLayoutControls {...controls} />
    </>
  );
}
