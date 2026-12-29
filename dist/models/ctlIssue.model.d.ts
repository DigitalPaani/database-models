import type { Model, Types } from "mongoose";
import mongoose from "mongoose";
import { CtlBlockReason, CtlFalseAlarmReason, CtlIssueCloseCode, CtlIssueCreatedUsing, CtlIssueStatus, CtlLibrarySource, CtlOriginType, CtlRootCauseVia, CtlSeverityTag, CtlSourceItemKind, CtlSourceKind, CtlStage } from "../constants/ctlWork.constants";
import { ReadingTrend } from "../constants/closeTheLoop.constants";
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
export declare const ctlOriginSchema: mongoose.Schema<ICtlOrigin, Model<ICtlOrigin, any, any, any, mongoose.Document<unknown, any, ICtlOrigin> & ICtlOrigin & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, ICtlOrigin, mongoose.Document<unknown, {}, mongoose.FlatRecord<ICtlOrigin>> & mongoose.FlatRecord<ICtlOrigin> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare const ctlSourceSchema: mongoose.Schema<ICtlSource, Model<ICtlSource, any, any, any, mongoose.Document<unknown, any, ICtlSource> & ICtlSource & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, ICtlSource, mongoose.Document<unknown, {}, mongoose.FlatRecord<ICtlSource>> & mongoose.FlatRecord<ICtlSource> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare const ctlReadingSchema: mongoose.Schema<ICtlReading, Model<ICtlReading, any, any, any, mongoose.Document<unknown, any, ICtlReading> & ICtlReading & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, ICtlReading, mongoose.Document<unknown, {}, mongoose.FlatRecord<ICtlReading>> & mongoose.FlatRecord<ICtlReading> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
declare const CtlIssueModel: Model<ICtlIssue>;
export default CtlIssueModel;
export { CtlIssueModel };
//# sourceMappingURL=ctlIssue.model.d.ts.map