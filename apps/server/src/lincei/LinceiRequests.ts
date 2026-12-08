/**
 * LinceiRequests - answers the one RPC Lincei's clients call.
 *
 * The transport hands every `lincei.request` here. Each case reads its input,
 * calls one service, and shapes the answer; the behavior lives in the
 * services.
 *
 * @module LinceiRequests
 */
import {
  LINCEI_WS_METHODS,
  LinceiRequestError,
  type LinceiRequest,
  type LinceiResponse,
} from "@t3tools/contracts";
import * as HostProcess from "@t3tools/shared/HostProcess";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";

import { linceiAgentInstructions } from "./agentInstructions.ts";
import * as ClinicalDatasets from "./ClinicalDatasets.ts";
import * as ClinicalImageRequests from "./ClinicalImageRequests.ts";
import * as ClinicalRuntime from "./ClinicalRuntime.ts";
import * as LinceiPreferences from "./LinceiPreferences.ts";
import * as ResearchBoard from "./ResearchBoard.ts";

/** The RPC method this service answers, for the transport's handler table. */
export const method = LINCEI_WS_METHODS.request;

export class LinceiRequests extends Context.Service<
  LinceiRequests,
  {
    readonly handle: (request: LinceiRequest) => Effect.Effect<LinceiResponse, LinceiRequestError>;
  }
>()("t3/lincei/LinceiRequests") {}

const toRequestError = (error: {
  readonly message: string;
  readonly detail?: string | undefined;
}) =>
  new LinceiRequestError({
    message: error.message,
    ...(error.detail === undefined ? {} : { detail: error.detail }),
  });

const make = Effect.gen(function* () {
  const clinicalRuntime = yield* ClinicalRuntime.ClinicalRuntime;
  const clinicalDatasets = yield* ClinicalDatasets.ClinicalDatasets;
  const imageRequests = yield* ClinicalImageRequests.ClinicalImageRequests;
  const researchBoard = yield* ResearchBoard.ResearchBoard;
  const linceiPreferences = yield* LinceiPreferences.LinceiPreferences;
  const platform = yield* HostProcess.Platform;

  const datasets = Effect.all([clinicalDatasets.list, clinicalDatasets.actions], {
    concurrency: 2,
  }).pipe(
    Effect.map(
      ([list, actions]): LinceiResponse => ({ _tag: "ClinicalDatasets", datasets: list, actions }),
    ),
    Effect.mapError(toRequestError),
  );

  /** After an answer, the requests of the thread it was in, as the client then shows them. */
  const threadRequests = (answered: { readonly threadId: string }) =>
    Effect.map(
      imageRequests.forThread(answered.threadId),
      (requests): LinceiResponse => ({ _tag: "ClinicalImageRequests", requests }),
    );

  /**
   * A request that needs M4 or Vitrine before they are installed is answered
   * with how far setup is instead.
   */
  const whenInstalled = (answer: Effect.Effect<LinceiResponse, LinceiRequestError>) =>
    Effect.flatMap(clinicalRuntime.status, (status) =>
      ClinicalRuntime.toolsInstalled(status)
        ? answer
        : Effect.succeed<LinceiResponse>({ _tag: "Clinical", status }),
    );

  const handle = Effect.fn("LinceiRequests.handle")(function* (
    request: LinceiRequest,
  ): Effect.fn.Return<LinceiResponse, LinceiRequestError> {
    switch (request._tag) {
      case "ClinicalStatus":
        return { _tag: "Clinical", status: yield* clinicalRuntime.status };
      case "ClinicalSetup":
        return { _tag: "Clinical", status: yield* clinicalRuntime.setup({ force: request.force }) };
      case "ResearchBoardOpen":
        return yield* whenInstalled(
          researchBoard.open(request.cwd).pipe(
            Effect.map((board): LinceiResponse => ({ _tag: "ResearchBoard", board })),
            Effect.mapError(toRequestError),
          ),
        );
      case "ResearchBoardActivity":
        return yield* whenInstalled(
          researchBoard.activity(request.cwd).pipe(
            Effect.map(
              (updatedAt): LinceiResponse => ({
                _tag: "ResearchBoardActivity",
                ...(Option.isSome(updatedAt) ? { updatedAt: updatedAt.value } : {}),
              }),
            ),
            Effect.mapError(toRequestError),
          ),
        );
      case "ClinicalDatasets":
        return yield* whenInstalled(datasets);
      case "ClinicalDatasetAdd":
        return yield* whenInstalled(
          clinicalDatasets
            .add(request)
            .pipe(Effect.mapError(toRequestError), Effect.andThen(datasets)),
        );
      case "ClinicalDatasetDownload":
        return yield* whenInstalled(
          clinicalDatasets
            .download(request)
            .pipe(Effect.mapError(toRequestError), Effect.andThen(datasets)),
        );
      case "ClinicalDatasetDefine":
        return yield* whenInstalled(
          clinicalDatasets
            .define(request)
            .pipe(Effect.mapError(toRequestError), Effect.andThen(datasets)),
        );
      case "ClinicalDataFolderOpen":
        return yield* whenInstalled(
          clinicalDatasets
            .openFolder(request.name)
            .pipe(Effect.mapError(toRequestError), Effect.as<LinceiResponse>({ _tag: "Done" })),
        );
      case "ClinicalDatasetRemove":
        return yield* whenInstalled(
          clinicalDatasets
            .remove(request.name)
            .pipe(Effect.mapError(toRequestError), Effect.andThen(datasets)),
        );
      case "ClinicalDatasetCancel":
        return yield* whenInstalled(
          clinicalDatasets.cancel(request.name).pipe(Effect.andThen(datasets)),
        );
      case "ClinicalImageRequests":
        return {
          _tag: "ClinicalImageRequests",
          requests: yield* imageRequests.forThread(request.threadId),
        };
      case "ClinicalImageRequestAnswer":
        return yield* imageRequests
          .answer(request.id, request.credentials)
          .pipe(Effect.mapError(toRequestError), Effect.andThen(threadRequests));
      case "ClinicalImageRequestDecline":
        return yield* imageRequests
          .decline(request.id)
          .pipe(Effect.mapError(toRequestError), Effect.andThen(threadRequests));
      case "Preferences":
        return { _tag: "Preferences", preferences: yield* linceiPreferences.get };
      case "PreferencesUpdate":
        return {
          _tag: "Preferences",
          preferences: yield* linceiPreferences.update({ techieMode: request.techieMode }),
        };
      case "AgentBriefing": {
        const { techieMode } = yield* linceiPreferences.get;
        return {
          _tag: "AgentBriefing",
          instructions: linceiAgentInstructions({ techieMode, platform }),
          techieMode,
          skills: yield* clinicalRuntime.skills,
        };
      }
      case "ClinicalSkillText": {
        const text = yield* clinicalRuntime.skillText(request.name);
        if (Option.isNone(text)) {
          return yield* new LinceiRequestError({
            message: `Lincei has no clinical skill called "${request.name.slice(0, 60)}". Open Settings, Clinical Data again to see the current list.`,
          });
        }
        return { _tag: "ClinicalSkillText", name: request.name, text: text.value };
      }
    }
  });

  return LinceiRequests.of({ handle });
});

export const layer = Layer.effect(LinceiRequests, make);

/**
 * The service as ws.ts takes it. Optional so upstream's transport tests, which build the RPC
 * layer from a mock of every service they know, need no Lincei line; server.ts always provides it.
 */
export const forTransport = Effect.serviceOption(LinceiRequests).pipe(
  Effect.map(
    Option.getOrElse(() =>
      LinceiRequests.of({
        handle: Effect.fn("LinceiRequests.handle")(() =>
          Effect.die(new Error("LinceiRequests is not provided")),
        ),
      }),
    ),
  ),
);
