import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import {
  CTL_ISSUE_CREATED_USING,
  CTL_ISSUE_STATUSES,
  CTL_ORIGIN_TYPES,
  CTL_SEVERITY_TAGS,
  CTL_STAGES,
  CtlIssueCreatedUsing,
  CtlIssueStatus,
  CtlOriginType,
  CtlSeverityTag,
  CtlStage,
} from "../constants/ctlWork.constants";

/**
 * CTL issues (collection `ctlIssues`): a problem at a plant (asset), raised by the system (AUTOMATIC)
 * or through an operator's report (MANUAL, with reportId). NOT_STARTED → STARTED → COMPLETED.
 */

/** Where the issue sits: PLANT carries no id, every other type does. */
export interface ICtlOrigin {
  type: CtlOriginType;
  id: Types.ObjectId | null;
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
  /** The trigger component that raised it, which is how the trigger closes it again; null when a person did. */
  triggerComponentId: Types.ObjectId | null;
  /** The operator's report that raised it; MANUAL issues only. */
  reportId: Types.ObjectId | null;
  createdBy: Types.ObjectId | null;
  startedBy: Types.ObjectId | null;
  startedAt: Date | null;
  completedBy: Types.ObjectId | null;
  completedAt: Date | null;
  /** The ctlFlows record this issue follows; null for now. */
  flowId: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

export const ctlOriginSchema = new Schema<ICtlOrigin>(
  {
    type: { type: String, enum: CTL_ORIGIN_TYPES, required: true },
    id: { type: Schema.Types.ObjectId, default: null },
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
    triggerComponentId: { type: Schema.Types.ObjectId, default: null },
    reportId: { type: Schema.Types.ObjectId, default: null },
    createdBy: { type: Schema.Types.ObjectId, default: null },
    startedBy: { type: Schema.Types.ObjectId, default: null },
    startedAt: { type: Date, default: null },
    completedBy: { type: Schema.Types.ObjectId, default: null },
    completedAt: { type: Date, default: null },
    flowId: { type: Schema.Types.ObjectId, default: null },
  },
  { timestamps: true },
);

ctlIssueSchema.index({ assetId: 1, status: 1, createdAt: -1 });
ctlIssueSchema.index({ assetId: 1, status: 1, completedAt: -1 });
ctlIssueSchema.index({ triggerComponentId: 1, status: 1 });

const CtlIssueModel: Model<ICtlIssue> = mongoose.model<ICtlIssue>(
  "CtlIssue",
  ctlIssueSchema,
  "ctlIssues",
);

export default CtlIssueModel;
export { CtlIssueModel };
