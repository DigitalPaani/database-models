import type { Document, Model, Types } from "mongoose";
import mongoose from "mongoose";
/**
 * CTL flows (collection `ctlFlows`): the ready-made steps an operator follows for a unit process type (activated_sludge,
 * anaerobic_treatment, …) or an equipment class (Blower, Motor, …), with what starts them
 * (maintenance schedules, symptoms) and the work they take.
 *
 * One document is one flow of one unit process type or equipment class. The same flowId can belong to
 * several types (a shared flow is stored once per type), so a flow is known by
 * (entityKind, entityType, flowId). `contractVersion` is the flow library's version the flow was loaded
 * from ("3.0.0"), so flows from an older library can be told apart.
 *
 * Read the flows of a type with: CtlFlowModel.find({ entityKind: "UNIT_PROCESS", entityType: "activated_sludge" })
 */
/** What the flow belongs to. */
declare const CTL_FLOW_ENTITY_KINDS: readonly ["UNIT_PROCESS", "EQUIPMENT"];
type CtlFlowEntityKind = (typeof CTL_FLOW_ENTITY_KINDS)[number];
/**
 * Values seen in the source data, kept as plain strings in the schema so a new value from the
 * flow library does not break a load: flowType maintenance | remedial | diagnostic; task taskType
 * routine_check | remedial_maintenance | preventative_maintenance | calibration | manual_testing |
 * routine_work; stepKind action | question | reading | wait; evidence photo | photo_optional;
 * schedule basis calendar | run_hours | whichever_first.
 */
declare const CTL_FLOW_TYPES: readonly ["maintenance", "remedial", "diagnostic"];
/** A number with its unit: { numericValue: 15, unit: "min" }. */
interface IFlowQuantity {
    numericValue: number;
    unit: string;
}
/** One answer to a question step, and where it leads. */
interface IFlowAnswer {
    answer: string;
    nextTaskId: string | null;
    causeId: string | null;
    /** Shown when the answer needs the operator's own words ("None of these: describe what you found"). */
    openNote: string | null;
}
/** One step of a flow. */
interface IFlowTask {
    taskId: string;
    name: string | null;
    description: string | null;
    taskType: string;
    workKind: string | null;
    stepKind: string | null;
    /** What the operator must capture: photo, photo_optional. */
    evidence: string[];
    /** Sensor purpose tag a reading step is about (PH, DO, MLSS, …). */
    purposeTag: string | null;
    answers: IFlowAnswer[];
    threshold: number | null;
    /** How long a wait step lasts. */
    waitDuration: IFlowQuantity | null;
    requiresVerification: boolean;
    /** Flow ids this step can open. */
    opens: string[];
}
/** The work a flow takes, when known. */
interface IFlowWork {
    labourHours: number | null;
    parts: unknown;
    performedBy: string | null;
    statutory: boolean;
    requiresVerification: boolean;
}
/** An interval per criticality of the equipment or process. */
interface IFlowIntervals<T> {
    critical: T;
    essential: T;
    standard: T;
}
/** A maintenance schedule that starts the flow. */
interface IFlowMaintenanceSchedule {
    /** When the schedule applies: an expression ({ booleanLiteral } or { call: { fn, operands } }). */
    appliesIf: Record<string, unknown> | null;
    basis: string;
    intervals: IFlowIntervals<IFlowQuantity> | null;
    runHourIntervals: IFlowIntervals<number> | null;
    runHourSource: {
        method: string;
        sensorId: Types.ObjectId | null;
    } | null;
    countFrom: string | null;
}
/** A symptom that starts the flow. */
interface IFlowTrigger {
    appliesIf: Record<string, unknown> | null;
    symptomId: string;
}
interface ICtlFlow extends Document {
    /** Version of the flow library (its `contractVersion`) this flow was loaded from, e.g. "3.0.0". */
    contractVersion: string;
    entityKind: CtlFlowEntityKind;
    /** Unit process type (activated_sludge, …) or equipment class (Blower, …), as in the flow library. */
    entityType: string;
    flowId: string;
    name: string;
    flowType: string;
    programme: string | null;
    followsFlowId: string | null;
    tasks: IFlowTask[];
    work: IFlowWork | null;
    startedBy: {
        maintenanceSchedules: IFlowMaintenanceSchedule[];
        taskFlows: IFlowTrigger[];
    };
    createdAt: Date;
    updatedAt: Date;
}
declare const flowTaskSchema: mongoose.Schema<IFlowTask, Model<IFlowTask, any, any, any, Document<unknown, any, IFlowTask> & IFlowTask & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IFlowTask, Document<unknown, {}, mongoose.FlatRecord<IFlowTask>> & mongoose.FlatRecord<IFlowTask> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
declare const workSchema: mongoose.Schema<IFlowWork, Model<IFlowWork, any, any, any, Document<unknown, any, IFlowWork> & IFlowWork & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IFlowWork, Document<unknown, {}, mongoose.FlatRecord<IFlowWork>> & mongoose.FlatRecord<IFlowWork> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
declare const startedBySchema: mongoose.Schema<{
    maintenanceSchedules: IFlowMaintenanceSchedule[];
    taskFlows: IFlowTrigger[];
}, Model<{
    maintenanceSchedules: IFlowMaintenanceSchedule[];
    taskFlows: IFlowTrigger[];
}, any, any, any, Document<unknown, any, {
    maintenanceSchedules: IFlowMaintenanceSchedule[];
    taskFlows: IFlowTrigger[];
}> & {
    maintenanceSchedules: IFlowMaintenanceSchedule[];
    taskFlows: IFlowTrigger[];
} & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    maintenanceSchedules: IFlowMaintenanceSchedule[];
    taskFlows: IFlowTrigger[];
}, Document<unknown, {}, mongoose.FlatRecord<{
    maintenanceSchedules: IFlowMaintenanceSchedule[];
    taskFlows: IFlowTrigger[];
}>> & mongoose.FlatRecord<{
    maintenanceSchedules: IFlowMaintenanceSchedule[];
    taskFlows: IFlowTrigger[];
}> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
declare const CtlFlowModel: Model<ICtlFlow>;
export { CtlFlowModel, ICtlFlow, IFlowTask, IFlowAnswer, IFlowWork, IFlowQuantity, IFlowMaintenanceSchedule, IFlowTrigger, CtlFlowEntityKind, CTL_FLOW_ENTITY_KINDS, CTL_FLOW_TYPES, flowTaskSchema, startedBySchema, workSchema, };
//# sourceMappingURL=ctlFlow.model.d.ts.map