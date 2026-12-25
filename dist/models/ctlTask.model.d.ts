import type { Model, Types } from "mongoose";
import { CtlBlockReason, CtlLibrarySource, CtlSignoffDecision, CtlStage, CtlTaskCriticality, CtlTaskStatus, CtlTaskType } from "../constants/ctlWork.constants";
import type { ICtlOrigin, ICtlReading, ICtlSource } from "./ctlIssue.model";
import type { CtlFlowEntityKind } from "./ctlFlow.model";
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
/** The library flow a task follows, as it was when the task was raised. */
export interface ICtlFlowRef {
    source: CtlLibrarySource;
    flowId: string;
    entityKind: CtlFlowEntityKind | null;
    entityType: string | null;
    contentHash: string | null;
}
/** What started a condition job. */
export interface ICtlTaskSignal {
    firedAt: Date;
    reading: ICtlReading | null;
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
    /** Null for a task an operator or a flow raised. */
    source: ICtlSource | null;
    /** plantConfig:<plantId>:<uid>:<scheduledFor ISO>: one task per occurrence, however often it is reported. */
    occurrenceKey: string | null;
    origin: ICtlOrigin | null;
    /** When the work was due to start: the recurrence time, or the firing time. The base for deadline. */
    scheduledFor: Date | null;
    /** taskFlowId stays equal to flowRef.flowId, so current readers still work. */
    flowRef: ICtlFlowRef | null;
    /** The issue whose flow opened this task. */
    issueId: Types.ObjectId | null;
    signal: ICtlTaskSignal | null;
    criticality: CtlTaskCriticality | null;
    createdAt: Date;
    updatedAt: Date;
}
declare const CtlTaskModel: Model<ICtlTask>;
export default CtlTaskModel;
export { CtlTaskModel };
//# sourceMappingURL=ctlTask.model.d.ts.map