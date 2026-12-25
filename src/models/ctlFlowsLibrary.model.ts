import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import { CTL_CUSTOM_ID_PATTERN, CTL_LIBRARY_ENTRY_SOURCE } from "../constants/ctlLibrary.constants";
import { CTL_FLOW_ENTITY_KINDS, CTL_FLOW_TYPES, flowTaskSchema, startedBySchema, workSchema } from "./ctlFlow.model";
import type { CtlFlowEntityKind, IFlowMaintenanceSchedule, IFlowTask, IFlowTrigger, IFlowWork } from "./ctlFlow.model";
import { lifecycleFields } from "./ctlLibraryEntry.schemas";
import type { EntryLifecycle } from "./ctlLibraryEntry.schemas";

/*
 * Flows we added ourselves (L1): the steps, answers and starts of the ontology's flows, taken from ctlFlow's own
 * sub-schemas, so one reader can take either. As there, one document per type a flow belongs to.
 *
 * Global: a flow added during a plant's setup may be used at any plant from then on.
 */

export interface CtlFlowsLibraryDoc extends EntryLifecycle {
  _id: Types.ObjectId;
  source: typeof CTL_LIBRARY_ENTRY_SOURCE;
  entityKind: CtlFlowEntityKind;
  /** Unit-process type or equipment class, the ontology's or ours. */
  entityType: string;
  flowId: string;
  name: string;
  /** What it is usually for. Nothing refuses a flow for its type: a task, an issue and a fix each take any (23 Dec). */
  flowType: (typeof CTL_FLOW_TYPES)[number];
  programme: string | null;
  followsFlowId: string | null;
  tasks: IFlowTask[];
  work: IFlowWork | null;
  startedBy: { maintenanceSchedules: IFlowMaintenanceSchedule[]; taskFlows: IFlowTrigger[] };
  /** The plant whose setup added it, as history only; null from the library screen. */
  createdAtPlantId: Types.ObjectId | null;
  /** The file a seed loaded it from; null for one a person added. */
  seededFrom: { file: string; sha: string } | null;
}

const NO_ID = { _id: false } as const;

const ctlFlowsLibrarySchema = new Schema<CtlFlowsLibraryDoc>(
  {
    source: { type: String, enum: [CTL_LIBRARY_ENTRY_SOURCE], default: CTL_LIBRARY_ENTRY_SOURCE, required: true },
    entityKind: { type: String, enum: [...CTL_FLOW_ENTITY_KINDS], required: true },
    entityType: { type: String, required: true, trim: true },
    flowId: { type: String, required: true, match: CTL_CUSTOM_ID_PATTERN },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    flowType: { type: String, enum: [...CTL_FLOW_TYPES], required: true },
    programme: { type: String, default: null },
    followsFlowId: { type: String, default: null },
    tasks: { type: [flowTaskSchema], default: [] },
    work: { type: workSchema, default: null },
    startedBy: { type: startedBySchema, default: () => ({}) },
    createdAtPlantId: { type: Schema.Types.ObjectId, default: null },
    seededFrom: { type: new Schema({ file: { type: String, required: true }, sha: { type: String, required: true } }, NO_ID), default: null },
    ...lifecycleFields,
  },
  // read: see ctlLibraryEntry.schemas. minimize off: an empty appliesIf is kept as sent.
  { timestamps: true, minimize: false, read: "primary" }
);

// One per type; it also serves "our flows of this type".
ctlFlowsLibrarySchema.index({ entityKind: 1, entityType: 1, flowId: 1 }, { unique: true });
// Whether a flow a task names exists, and every type it belongs to.
ctlFlowsLibrarySchema.index({ flowId: 1 });
// The flows an alert's symptom starts, for its type.
ctlFlowsLibrarySchema.index({ entityKind: 1, entityType: 1, "startedBy.taskFlows.symptomId": 1 });
// Where a root cause is reached from.
ctlFlowsLibrarySchema.index({ "tasks.answers.causeId": 1 });
// The library's list: the flows still in use.
ctlFlowsLibrarySchema.index({ retiredAt: 1 });

const CtlFlowsLibraryModel: Model<CtlFlowsLibraryDoc> = mongoose.model<CtlFlowsLibraryDoc>("CtlFlowsLibrary", ctlFlowsLibrarySchema, "ctlFlowsLibrary");

export default CtlFlowsLibraryModel;
export { CtlFlowsLibraryModel };
