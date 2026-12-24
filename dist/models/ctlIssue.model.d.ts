import type { Model, Types } from "mongoose";
import mongoose from "mongoose";
import { CtlIssueCreatedUsing, CtlIssueStatus, CtlOriginType, CtlSeverityTag, CtlStage } from "../constants/ctlWork.constants";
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
export declare const ctlOriginSchema: mongoose.Schema<ICtlOrigin, Model<ICtlOrigin, any, any, any, mongoose.Document<unknown, any, ICtlOrigin> & ICtlOrigin & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, ICtlOrigin, mongoose.Document<unknown, {}, mongoose.FlatRecord<ICtlOrigin>> & mongoose.FlatRecord<ICtlOrigin> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
declare const CtlIssueModel: Model<ICtlIssue>;
export default CtlIssueModel;
export { CtlIssueModel };
//# sourceMappingURL=ctlIssue.model.d.ts.map