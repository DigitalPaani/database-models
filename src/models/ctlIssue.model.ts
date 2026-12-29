import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import {
  CTL_BLOCK_REASONS,
  CTL_FALSE_ALARM_REASONS,
  CTL_ISSUE_CLOSE_CODES,
  CTL_ISSUE_CREATED_USING,
  CTL_ISSUE_STATUSES,
  CTL_LIBRARY_SOURCES,
  CTL_ORIGIN_TYPES,
  CTL_ROOT_CAUSE_VIAS,
  CTL_SEVERITY_TAGS,
  CTL_SOURCE_ITEM_KINDS,
  CTL_SOURCE_KINDS,
  CTL_STAGES,
  CtlBlockReason,
  CtlFalseAlarmReason,
  CtlIssueCloseCode,
  CtlIssueCreatedUsing,
  CtlIssueStatus,
  CtlLibrarySource,
  CtlOriginType,
  CtlRootCauseVia,
  CtlSeverityTag,
  CtlSourceItemKind,
  CtlSourceKind,
  CtlStage,
} from "../constants/ctlWork.constants";
import { READING_TRENDS, ReadingTrend } from "../constants/closeTheLoop.constants";
import { ctlFlowProgressSchema, ctlFlowRefSchema } from "./ctlFlowProgress.schemas";
import type { ICtlFlowProgress, ICtlFlowRef } from "./ctlFlowProgress.schemas";

/**
 * CTL issues (collection `ctlIssues`): a problem at a plant (asset), raised by the system (AUTOMATIC)
 * or through an operator's report (MANUAL, with reportId). NOT_STARTED → STARTED → COMPLETED.
 */

/** Where the issue sits: PLANT carries no id, every other type does. */
export interface ICtlOrigin {
  type: CtlOriginType;
  /**
   * A unit process's or a machine's LayoutEquipments _id, or a sensor's _id: populate "origin.id" for the rest of its
   * details. A unit process group or a group of panels has no LayoutEquipments record, so its id populates to null.
   */
  id: Types.ObjectId | null;
  /** The node's library code (a process type or an equipment class): with a symptom, it picks the flow that applies. */
  entityType: string | null;
  /** Its name (a sensor's tag) when the work was raised; missing on a record made before names were kept. */
  name?: string | null;
  /** The unit process it was in when the work was raised; a unit process is in itself. */
  processId?: Types.ObjectId | null;
  processName?: string | null;
}

/** What raised a record, when the system did: the plant-config item and the trigger behind it. */
export interface ICtlSource {
  kind: CtlSourceKind;
  plantId: Types.ObjectId;
  itemKind: CtlSourceItemKind;
  uid: string;
  /** The rule of a graded alert that fired; null for a task. */
  ruleUid: string | null;
  /** The import the item came in with; null for one added at the plant. */
  importId: Types.ObjectId | null;
  triggerId: Types.ObjectId;
  bindingId: Types.ObjectId | null;
}

/** A reading as CTL's ladder keeps it (ctlLadder.reading); unit is null when the formula has none. */
export interface ICtlReading {
  value: number;
  unit: string | null;
  band: string | null;
  trend: ReadingTrend | null;
}

/** The condition behind an automatic issue, apart from the operator's status. */
export interface ICtlIssueSignal {
  firstFiredAt: Date;
  lastFiredAt: Date;
  clearedAt: Date | null;
  active: boolean;
  fireCount: number;
  /** An event at or before it is not applied again, so a retried or a late report never counts twice. */
  lastEventAt: Date;
  reading: ICtlReading | null;
}

/** What was actually wrong. The operator UI writes it; name is copied, so a later rename leaves the record as it was. */
export interface ICtlRootCause {
  causeId: string;
  source: CtlLibrarySource;
  name: string | null;
  via: CtlRootCauseVia;
  /** The flow whose answer named it (via ANSWER). */
  flowRef: ICtlFlowRef | null;
  taskId: string | null;
  foundBy: Types.ObjectId;
  foundAt: Date;
  /** The cause's fix flow when it was found: work already started keeps it when the library changes later. */
  fixFlowRef: ICtlFlowRef | null;
}

/** How the issue ended. completedBy and completedAt say who closed it and when. */
export interface ICtlIssueCloseOutcome {
  code: CtlIssueCloseCode;
  /** Why it was a false alarm; null for a fix. */
  reasonCode: CtlFalseAlarmReason | null;
  note: string | null;
}

/** Why nobody can go on with the issue now, as on a task (ICtlTaskBlock). */
export interface ICtlIssueBlock {
  reason: CtlBlockReason;
  note: string | null;
  by: Types.ObjectId;
  at: Date;
}

export interface ICtlIssue {
  _id: Types.ObjectId;
  assetId: Types.ObjectId;
  name: string;
  origin: ICtlOrigin;
  stage: CtlStage;
  severityTag: CtlSeverityTag;
  status: CtlIssueStatus;
  createdUsing: CtlIssueCreatedUsing;
  /** The operator's report that raised it; MANUAL issues only. */
  reportId: Types.ObjectId | null;
  createdBy: Types.ObjectId | null;
  startedBy: Types.ObjectId | null;
  startedAt: Date | null;
  completedBy: Types.ObjectId | null;
  completedAt: Date | null;
  /** A flow record's _id, on older or manual issues; flowRef names the flow of a raised one. */
  flowId: Types.ObjectId | null;
  /** The library flow this issue follows, copied from its alert when it was raised; null when the alert has none. */
  flowRef: ICtlFlowRef | null;
  /** Where the operator is in the issue's flow; the operator UI writes it. */
  flowProgress: ICtlFlowProgress | null;
  /** Where the operator is in the root cause's fix flow (rootCause.fixFlowRef). */
  fixProgress: ICtlFlowProgress | null;
  /** Null for an issue an operator raised. */
  source: ICtlSource | null;
  /** plantConfig:<plantId>:<uid> while the issue is open, so an alert holds one; null once it is completed. */
  openKey: string | null;
  signal: ICtlIssueSignal | null;
  /** The highest severity of the alert's rules that fired while it was open. */
  peakSeverityTag: CtlSeverityTag | null;
  /** Why it fired: the alert's log message. */
  description: string | null;
  symptomId: string | null;
  /** Null while the issue is still being diagnosed. */
  rootCause: ICtlRootCause | null;
  /** The operator UI writes it as it completes the issue; null while open, and on one completed before it was kept. */
  closeOutcome: ICtlIssueCloseOutcome | null;
  /** Set while someone cannot go on with the issue; null otherwise. The operator UI writes it. */
  blocked: ICtlIssueBlock | null;
  createdAt: Date;
  updatedAt: Date;
}

/** The model an origin's id is in. Mongoose calls it with the origin, not with the issue or task that has it. */
const originModelOf = (origin: Pick<ICtlOrigin, "type"> | null): string =>
  origin?.type === "SENSOR" ? "sensors" : "LayoutEquipments";

export const ctlOriginSchema = new Schema<ICtlOrigin>(
  {
    type: { type: String, enum: CTL_ORIGIN_TYPES, required: true },
    id: { type: Schema.Types.ObjectId, ref: originModelOf, default: null },
    entityType: { type: String, default: null },
    name: { type: String, default: null },
    processId: { type: Schema.Types.ObjectId, ref: "LayoutEquipments", default: null },
    processName: { type: String, default: null },
  },
  { _id: false },
);

export const ctlSourceSchema = new Schema<ICtlSource>(
  {
    kind: { type: String, enum: CTL_SOURCE_KINDS, required: true },
    plantId: { type: Schema.Types.ObjectId, required: true },
    itemKind: { type: String, enum: CTL_SOURCE_ITEM_KINDS, required: true },
    uid: { type: String, required: true },
    ruleUid: { type: String, default: null },
    importId: { type: Schema.Types.ObjectId, default: null },
    triggerId: { type: Schema.Types.ObjectId, required: true },
    bindingId: { type: Schema.Types.ObjectId, default: null },
  },
  { _id: false },
);

export const ctlReadingSchema = new Schema<ICtlReading>(
  {
    value: { type: Number, required: true },
    unit: { type: String, default: null },
    band: { type: String, default: null },
    trend: { type: String, enum: [...READING_TRENDS, null], default: null },
  },
  { _id: false },
);

const issueSignalSchema = new Schema<ICtlIssueSignal>(
  {
    firstFiredAt: { type: Date, required: true },
    lastFiredAt: { type: Date, required: true },
    clearedAt: { type: Date, default: null },
    active: { type: Boolean, required: true },
    fireCount: { type: Number, required: true, min: 1 },
    lastEventAt: { type: Date, required: true },
    reading: { type: ctlReadingSchema, default: null },
  },
  { _id: false },
);

const rootCauseSchema = new Schema<ICtlRootCause>(
  {
    causeId: { type: String, required: true },
    source: { type: String, enum: CTL_LIBRARY_SOURCES, required: true },
    name: { type: String, default: null },
    via: { type: String, enum: CTL_ROOT_CAUSE_VIAS, required: true },
    flowRef: { type: ctlFlowRefSchema, default: null },
    taskId: { type: String, default: null },
    foundBy: { type: Schema.Types.ObjectId, required: true },
    foundAt: { type: Date, required: true },
    fixFlowRef: { type: ctlFlowRefSchema, default: null },
  },
  { _id: false },
);

const closeOutcomeSchema = new Schema<ICtlIssueCloseOutcome>(
  {
    code: { type: String, enum: CTL_ISSUE_CLOSE_CODES, required: true },
    reasonCode: { type: String, enum: [...CTL_FALSE_ALARM_REASONS, null], default: null },
    note: { type: String, default: null },
  },
  { _id: false },
);

const issueBlockSchema = new Schema<ICtlIssueBlock>(
  {
    reason: { type: String, enum: CTL_BLOCK_REASONS, required: true },
    note: { type: String, default: null },
    by: { type: Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
  },
  { _id: false },
);

const ctlIssueSchema = new Schema<ICtlIssue>(
  {
    assetId: { type: Schema.Types.ObjectId, required: true },
    name: { type: String, required: true, trim: true },
    origin: { type: ctlOriginSchema, required: true },
    stage: { type: String, enum: CTL_STAGES, required: true },
    severityTag: { type: String, enum: CTL_SEVERITY_TAGS, required: true },
    status: { type: String, enum: CTL_ISSUE_STATUSES, default: "NOT_STARTED" },
    createdUsing: { type: String, enum: CTL_ISSUE_CREATED_USING, required: true },
    reportId: { type: Schema.Types.ObjectId, default: null },
    createdBy: { type: Schema.Types.ObjectId, default: null },
    startedBy: { type: Schema.Types.ObjectId, default: null },
    startedAt: { type: Date, default: null },
    completedBy: { type: Schema.Types.ObjectId, default: null },
    completedAt: { type: Date, default: null },
    flowId: { type: Schema.Types.ObjectId, default: null },
    flowRef: { type: ctlFlowRefSchema, default: null },
    flowProgress: { type: ctlFlowProgressSchema, default: null },
    fixProgress: { type: ctlFlowProgressSchema, default: null },
    source: { type: ctlSourceSchema, default: null },
    openKey: { type: String, default: null },
    signal: { type: issueSignalSchema, default: null },
    peakSeverityTag: { type: String, enum: [...CTL_SEVERITY_TAGS, null], default: null },
    description: { type: String, default: null },
    symptomId: { type: String, default: null },
    rootCause: { type: rootCauseSchema, default: null },
    closeOutcome: { type: closeOutcomeSchema, default: null },
    blocked: { type: issueBlockSchema, default: null },
  },
  { timestamps: true },
);

ctlIssueSchema.index({ assetId: 1, status: 1, createdAt: -1 });
ctlIssueSchema.index({ assetId: 1, status: 1, completedAt: -1 });
// One open issue per alert. Partial on a string, so completed and manual issues (openKey null) never collide.
ctlIssueSchema.index({ openKey: 1 }, { unique: true, partialFilterExpression: { openKey: { $type: "string" } } });
// An alert's issue history.
ctlIssueSchema.index({ "source.plantId": 1, "source.uid": 1, createdAt: -1 });

const CtlIssueModel: Model<ICtlIssue> = mongoose.model<ICtlIssue>(
  "CtlIssue",
  ctlIssueSchema,
  "ctlIssues",
);

export default CtlIssueModel;
export { CtlIssueModel };
