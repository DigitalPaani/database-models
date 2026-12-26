import type { Model, Types } from "mongoose";
import { CtlBlockReason, CtlSignoffDecision, CtlStage, CtlTaskCriticality, CtlTaskStatus, CtlTaskType } from "../constants/ctlWork.constants";
import type { ICtlOrigin, ICtlReading, ICtlSource } from "./ctlIssue.model";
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
declare const CtlTaskModel: Model<ICtlTask>;
export default CtlTaskModel;
export { CtlTaskModel };
//# sourceMappingURL=ctlTask.model.d.ts.map