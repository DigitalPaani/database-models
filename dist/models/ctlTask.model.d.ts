import type { Model, Types } from "mongoose";
import { CtlBlockReason, CtlSignoffDecision, CtlStage, CtlTaskStatus, CtlTaskType } from "../constants/ctlWork.constants";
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
declare const CtlTaskModel: Model<ICtlTask>;
export default CtlTaskModel;
export { CtlTaskModel };
//# sourceMappingURL=ctlTask.model.d.ts.map