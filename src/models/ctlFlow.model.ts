import type { Document, Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";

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
const CTL_FLOW_ENTITY_KINDS = ["UNIT_PROCESS", "EQUIPMENT"] as const;
type CtlFlowEntityKind = (typeof CTL_FLOW_ENTITY_KINDS)[number];

/**
 * Values seen in the source data, kept as plain strings in the schema so a new value from the
 * flow library does not break a load: flowType maintenance | remedial | diagnostic; task taskType
 * routine_check | remedial_maintenance | preventative_maintenance | calibration | manual_testing |
 * routine_work; stepKind action | question | reading | wait; evidence photo | photo_optional;
 * schedule basis calendar | run_hours | whichever_first.
 */
const CTL_FLOW_TYPES = ["maintenance", "remedial", "diagnostic"] as const;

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
  runHourSource: { method: string; sensorId: Types.ObjectId | null } | null;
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

const quantitySchema = new Schema<IFlowQuantity>(
  {
    numericValue: { type: Number, required: true },
    unit: { type: String, required: true },
  },
  { _id: false }
);

const answerSchema = new Schema<IFlowAnswer>(
  {
    answer: { type: String, required: true },
    nextTaskId: { type: String, default: null },
    causeId: { type: String, default: null },
    openNote: { type: String, default: null },
  },
  { _id: false }
);

const flowTaskSchema = new Schema<IFlowTask>(
  {
    taskId: { type: String, required: true },
    name: { type: String, default: null },
    description: { type: String, default: null },
    taskType: { type: String, required: true },
    workKind: { type: String, default: null },
    stepKind: { type: String, default: null },
    evidence: { type: [String], default: [] },
    purposeTag: { type: String, default: null },
    answers: { type: [answerSchema], default: [] },
    threshold: { type: Number, default: null },
    waitDuration: { type: quantitySchema, default: null },
    requiresVerification: { type: Boolean, default: false },
    opens: { type: [String], default: [] },
  },
  { _id: false }
);

const workSchema = new Schema<IFlowWork>(
  {
    labourHours: { type: Number, default: null },
    parts: { type: Schema.Types.Mixed, default: null },
    performedBy: { type: String, default: null },
    statutory: { type: Boolean, default: false },
    requiresVerification: { type: Boolean, default: false },
  },
  { _id: false }
);

const quantityIntervalsSchema = new Schema<IFlowIntervals<IFlowQuantity>>(
  {
    critical: { type: quantitySchema, required: true },
    essential: { type: quantitySchema, required: true },
    standard: { type: quantitySchema, required: true },
  },
  { _id: false }
);

const runHourIntervalsSchema = new Schema<IFlowIntervals<number>>(
  {
    critical: { type: Number, required: true },
    essential: { type: Number, required: true },
    standard: { type: Number, required: true },
  },
  { _id: false }
);

const maintenanceScheduleSchema = new Schema<IFlowMaintenanceSchedule>(
  {
    appliesIf: { type: Schema.Types.Mixed, default: null },
    basis: { type: String, required: true },
    intervals: { type: quantityIntervalsSchema, default: null },
    runHourIntervals: { type: runHourIntervalsSchema, default: null },
    runHourSource: {
      type: new Schema(
        {
          method: { type: String, required: true },
          sensorId: { type: Schema.Types.ObjectId, ref: "sensors", default: null },
        },
        { _id: false }
      ),
      default: null,
    },
    countFrom: { type: String, default: null },
  },
  { _id: false }
);

const triggerSchema = new Schema<IFlowTrigger>(
  {
    appliesIf: { type: Schema.Types.Mixed, default: null },
    symptomId: { type: String, required: true },
  },
  { _id: false }
);

const startedBySchema = new Schema<ICtlFlow["startedBy"]>(
  {
    maintenanceSchedules: { type: [maintenanceScheduleSchema], default: [] },
    taskFlows: { type: [triggerSchema], default: [] },
  },
  { _id: false }
);

const ctlFlowSchema = new Schema<ICtlFlow>(
  {
    contractVersion: { type: String, required: true, trim: true },
    entityKind: { type: String, enum: CTL_FLOW_ENTITY_KINDS, required: true },
    entityType: { type: String, required: true, trim: true },
    flowId: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    flowType: { type: String, required: true },
    programme: { type: String, default: null },
    followsFlowId: { type: String, default: null },
    tasks: { type: [flowTaskSchema], default: [] },
    work: { type: workSchema, default: null },
    startedBy: {
      type: startedBySchema,
      default: () => ({ maintenanceSchedules: [], taskFlows: [] }),
    },
  },
  { timestamps: true }
);

// One flow per type; and "the flows of this type (of this flowType)".
ctlFlowSchema.index({ entityKind: 1, entityType: 1, flowId: 1 }, { unique: true });
ctlFlowSchema.index({ entityKind: 1, entityType: 1, flowType: 1 });
// Every type a shared flow belongs to.
ctlFlowSchema.index({ flowId: 1 });

const CtlFlowModel: Model<ICtlFlow> = mongoose.model<ICtlFlow>("CtlFlow", ctlFlowSchema, "ctlFlows");

export {
  CtlFlowModel,
  ICtlFlow,
  IFlowTask,
  IFlowAnswer,
  IFlowWork,
  IFlowQuantity,
  IFlowMaintenanceSchedule,
  IFlowTrigger,
  CtlFlowEntityKind,
  CTL_FLOW_ENTITY_KINDS,
  CTL_FLOW_TYPES,
  // Our own flows (ctlFlowsLibrary) are made of the same parts.
  flowTaskSchema,
  startedBySchema,
  workSchema,
};
