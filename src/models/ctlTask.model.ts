import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import {
  CTL_BLOCK_REASONS,
  CTL_SIGNOFF_DECISIONS,
  CTL_STAGES,
  CTL_TASK_STATUSES,
  CTL_TASK_TYPES,
  CtlBlockReason,
  CtlSignoffDecision,
  CtlStage,
  CtlTaskStatus,
  CtlTaskType,
} from "../constants/ctlWork.constants";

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
  /** The ctlFlows record this task follows; null for now. */
  flowId: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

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
  },
  { timestamps: true },
);

ctlTaskSchema.index({ assetId: 1, status: 1, deadline: 1 });
ctlTaskSchema.index({ assetId: 1, status: 1, completedAt: -1 });

const CtlTaskModel: Model<ICtlTask> = mongoose.model<ICtlTask>(
  "CtlTask",
  ctlTaskSchema,
  "ctlTasks",
);

export default CtlTaskModel;
export { CtlTaskModel };
