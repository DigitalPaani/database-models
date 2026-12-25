import type { Types } from "mongoose";
import { Schema } from "mongoose";
import type { CtlFlowProgressStatus, CtlLibrarySource } from "../constants/ctlWork.constants";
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
export declare const ctlFlowRefSchema: Schema<ICtlFlowRef, import("mongoose").Model<ICtlFlowRef, any, any, any, import("mongoose").Document<unknown, any, ICtlFlowRef> & ICtlFlowRef & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ICtlFlowRef, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<ICtlFlowRef>> & import("mongoose").FlatRecord<ICtlFlowRef> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare const ctlFlowProgressSchema: Schema<ICtlFlowProgress, import("mongoose").Model<ICtlFlowProgress, any, any, any, import("mongoose").Document<unknown, any, ICtlFlowProgress> & ICtlFlowProgress & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, ICtlFlowProgress, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<ICtlFlowProgress>> & import("mongoose").FlatRecord<ICtlFlowProgress> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=ctlFlowProgress.schemas.d.ts.map