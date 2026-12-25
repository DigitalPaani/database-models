import type { Types } from "mongoose";
import { Schema } from "mongoose";
import { CTL_FLOW_PROGRESS_STATUSES, CTL_LIBRARY_SOURCES } from "../constants/ctlWork.constants";
import type { CtlFlowProgressStatus, CtlLibrarySource } from "../constants/ctlWork.constants";
import { CTL_FLOW_ENTITY_KINDS } from "./ctlFlow.model";
import type { CtlFlowEntityKind } from "./ctlFlow.model";

/**
 * Which library flow a ctlIssue or a ctlTask follows, and where the person is in it. Both records embed these, and
 * both plant configuration (which raises the work) and the operator UI (which runs it) write them.
 *
 * A flow is named by its flowRef, never by an _id: an ontology flow is read from ctlFlows and one of ours from
 * ctlFlowsLibrary, so an _id alone would not say where to look.
 */

/**
 * The library flow the work follows. Find it by (entityKind, entityType, flowId), else by flowId alone: the entity is
 * null when the work sits on a sensor or the plant, or its type is unknown.
 */
export interface ICtlFlowRef {
  /** ONTOLOGY: read from ctlFlows. CUSTOM: read from ctlFlowsLibrary. */
  source: CtlLibrarySource;
  flowId: string;
  entityKind: CtlFlowEntityKind | null;
  entityType: string | null;
  contentHash: string | null;
}

/** One answered step: the history of the walk through the flow. */
export interface ICtlFlowStepRecord {
  /** The flow task's taskId. */
  stepId: string;
  /** action | question | reading | wait, as the flow library has it. */
  stepKind: string;
  answer: string | null;
  /** The reading entered. */
  value: number | null;
  note: string | null;
  photoUrl: string | null;
  noPhotoReason: string | null;
  causeId: string | null;
  nextStepId: string | null;
  by: Types.ObjectId;
  at: Date;
}

export interface ICtlFlowProgress {
  /** The flow this progress is for: it no longer applies once the record follows another. */
  flowRef: ICtlFlowRef;
  status: CtlFlowProgressStatus;
  /** The step to do now; null once DONE. */
  currentStepId: string | null;
  /** The root cause the flow ended at, when an answer named one. */
  causeId: string | null;
  /** Oldest first. */
  steps: ICtlFlowStepRecord[];
  startedAt: Date;
  endedAt: Date | null;
}

export const ctlFlowRefSchema = new Schema<ICtlFlowRef>(
  {
    source: { type: String, enum: CTL_LIBRARY_SOURCES, required: true },
    flowId: { type: String, required: true },
    entityKind: { type: String, enum: [...CTL_FLOW_ENTITY_KINDS, null], default: null },
    entityType: { type: String, default: null },
    contentHash: { type: String, default: null },
  },
  { _id: false },
);

const flowStepRecordSchema = new Schema<ICtlFlowStepRecord>(
  {
    stepId: { type: String, required: true },
    stepKind: { type: String, required: true },
    answer: { type: String, default: null },
    value: { type: Number, default: null },
    note: { type: String, default: null },
    photoUrl: { type: String, default: null },
    noPhotoReason: { type: String, default: null },
    causeId: { type: String, default: null },
    nextStepId: { type: String, default: null },
    by: { type: Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
  },
  { _id: false },
);

export const ctlFlowProgressSchema = new Schema<ICtlFlowProgress>(
  {
    flowRef: { type: ctlFlowRefSchema, required: true },
    status: { type: String, enum: CTL_FLOW_PROGRESS_STATUSES, required: true },
    currentStepId: { type: String, default: null },
    causeId: { type: String, default: null },
    steps: { type: [flowStepRecordSchema], default: [] },
    startedAt: { type: Date, required: true },
    endedAt: { type: Date, default: null },
  },
  { _id: false },
);
