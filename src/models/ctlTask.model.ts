import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import {
  CTL_BLOCK_REASONS,
  CTL_SIGNOFF_DECISIONS,
  CTL_STAGES,
  CTL_TASK_CRITICALITIES,
  CTL_TASK_STATUSES,
  CTL_TASK_TYPES,
  CtlBlockReason,
  CtlSignoffDecision,
  CtlStage,
  CtlTaskCriticality,
  CtlTaskStatus,
  CtlTaskType,
} from "../constants/ctlWork.constants";
import { ctlOriginSchema, ctlReadingSchema, ctlSourceSchema } from "./ctlIssue.model";
import type { ICtlOrigin, ICtlReading, ICtlSource } from "./ctlIssue.model";
import { ctlFlowProgressSchema, ctlFlowRefSchema } from "./ctlFlowProgress.schemas";
import type { ICtlFlowProgress, ICtlFlowRef } from "./ctlFlowProgress.schemas";

/**
 * CTL tasks (collection `ctlTasks`): work an operator does at a plant (asset), following a flow.
 * NOT_COMPLETED → IN_PROGRESS (started) → COMPLETED, or WAITING_FOR_SIGNOFF first when a lead must approve.
 */

export interface ICtlTaskSignoff {
  decision: CtlSignoffDecision;
  by: Types.ObjectId;
  at: Date;
  /** Required for SEND_BACK. */
  reason: string | null;
}

/** Set while someone cannot go on with the task. */
export interface ICtlTaskBlock {
  reason: CtlBlockReason;
  /** Required when reason is OTHER. */
  note: string | null;
  by: Types.ObjectId;
  at: Date;
}

/** What started a condition job. */
export interface ICtlTaskSignal {
  firedAt: Date;
  reading: ICtlReading | null;
}

/** A count and its unit, as the schedule gives it: 14 DAY, 500 HR. */
export interface ICtlTaskInterval {
  numericValue: number;
  unit: string;
}

/** How often the schedule behind the task repeats. basis says which interval counts: the calendar, run hours or both. */
export interface ICtlTaskRecurrence {
  basis: string;
  interval: ICtlTaskInterval | null;
  runHourInterval: ICtlTaskInterval | null;
}

/** What the schedule says of the job. Whether it needs sign-off is approvalRequired. */
export interface ICtlTaskWork {
  statutory: boolean;
  /** Free text, as the library words it. */
  performedBy: string | null;
}

export interface ICtlTask {
  _id: Types.ObjectId;
  assetId: Types.ObjectId;
  name: string;
  type: CtlTaskType;
  deadline: Date;
  /** Id of the task flow defined in the console. */
  taskFlowId: string;
  stage: CtlStage;
  approvalRequired: boolean;
  status: CtlTaskStatus;
  startedBy: Types.ObjectId | null;
  startedAt: Date | null;
  stepsCompletedAt: Date | null;
  /** Who finished the flow steps (the work itself; a sign off is recorded apart). */
  stepsCompletedBy: Types.ObjectId | null;
  completedAt: Date | null;
  signoff: ICtlTaskSignoff | null;
  blocked: ICtlTaskBlock | null;
  createdBy: Types.ObjectId | null;
  /** A flow record's _id, on older or manual tasks; flowRef names the flow of a raised one. */
  flowId: Types.ObjectId | null;
  /** Null for a task an operator or a flow raised. */
  source: ICtlSource | null;
  /** plantConfig:<plantId>:<uid>:<scheduledFor ISO>: one task per occurrence, however often it is reported. */
  occurrenceKey: string | null;
  origin: ICtlOrigin | null;
  /** When the work was due to start: the recurrence time, or the firing time. The base for deadline. */
  scheduledFor: Date | null;
  /** taskFlowId stays equal to flowRef.flowId, so current readers still work. */
  flowRef: ICtlFlowRef | null;
  /** Where the operator is in the task's flow; the operator UI writes it. */
  flowProgress: ICtlFlowProgress | null;
  /** The issue whose flow opened this task. */
  issueId: Types.ObjectId | null;
  signal: ICtlTaskSignal | null;
  criticality: CtlTaskCriticality | null;
  /** Both copied from the schedule when the task was raised; null for a task no schedule raised. */
  recurrence: ICtlTaskRecurrence | null;
  work: ICtlTaskWork | null;
  createdAt: Date;
  updatedAt: Date;
}

const taskSignalSchema = new Schema<ICtlTaskSignal>(
  {
    firedAt: { type: Date, required: true },
    reading: { type: ctlReadingSchema, default: null },
  },
  { _id: false },
);

const signoffSchema = new Schema<ICtlTaskSignoff>(
  {
    decision: { type: String, enum: CTL_SIGNOFF_DECISIONS, required: true },
    by: { type: Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
    reason: { type: String, default: null },
  },
  { _id: false },
);

const blockedSchema = new Schema<ICtlTaskBlock>(
  {
    reason: { type: String, enum: CTL_BLOCK_REASONS, required: true },
    note: { type: String, default: null },
    by: { type: Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
  },
  { _id: false },
);

const intervalSchema = new Schema<ICtlTaskInterval>(
  {
    numericValue: { type: Number, required: true },
    unit: { type: String, required: true },
  },
  { _id: false },
);

const recurrenceSchema = new Schema<ICtlTaskRecurrence>(
  {
    basis: { type: String, required: true },
    interval: { type: intervalSchema, default: null },
    runHourInterval: { type: intervalSchema, default: null },
  },
  { _id: false },
);

const workSchema = new Schema<ICtlTaskWork>(
  {
    statutory: { type: Boolean, default: false },
    performedBy: { type: String, default: null },
  },
  { _id: false },
);

const ctlTaskSchema = new Schema<ICtlTask>(
  {
    assetId: { type: Schema.Types.ObjectId, required: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: CTL_TASK_TYPES, required: true },
    deadline: { type: Date, required: true },
    taskFlowId: { type: String, required: true },
    stage: { type: String, enum: CTL_STAGES, required: true },
    approvalRequired: { type: Boolean, default: false },
    status: { type: String, enum: CTL_TASK_STATUSES, default: "NOT_COMPLETED" },
    startedBy: { type: Schema.Types.ObjectId, default: null },
    startedAt: { type: Date, default: null },
    stepsCompletedAt: { type: Date, default: null },
    stepsCompletedBy: { type: Schema.Types.ObjectId, default: null },
    completedAt: { type: Date, default: null },
    signoff: { type: signoffSchema, default: null },
    blocked: { type: blockedSchema, default: null },
    createdBy: { type: Schema.Types.ObjectId, default: null },
    flowId: { type: Schema.Types.ObjectId, default: null },
    source: { type: ctlSourceSchema, default: null },
    occurrenceKey: { type: String, default: null },
    origin: { type: ctlOriginSchema, default: null },
    scheduledFor: { type: Date, default: null },
    flowRef: { type: ctlFlowRefSchema, default: null },
    flowProgress: { type: ctlFlowProgressSchema, default: null },
    issueId: { type: Schema.Types.ObjectId, default: null },
    signal: { type: taskSignalSchema, default: null },
    criticality: { type: String, enum: [...CTL_TASK_CRITICALITIES, null], default: null },
    recurrence: { type: recurrenceSchema, default: null },
    work: { type: workSchema, default: null },
  },
  { timestamps: true },
);

ctlTaskSchema.index({ assetId: 1, status: 1, deadline: 1 });
ctlTaskSchema.index({ assetId: 1, status: 1, completedAt: -1 });
// One task per occurrence; tasks with no key (null) never collide.
ctlTaskSchema.index({ occurrenceKey: 1 }, { unique: true, partialFilterExpression: { occurrenceKey: { $type: "string" } } });
// An item's task history.
ctlTaskSchema.index({ "source.plantId": 1, "source.uid": 1, createdAt: -1 });

const CtlTaskModel: Model<ICtlTask> = mongoose.model<ICtlTask>(
  "CtlTask",
  ctlTaskSchema,
  "ctlTasks",
);

export default CtlTaskModel;
export { CtlTaskModel };
