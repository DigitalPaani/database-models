import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import { CTL_CUSTOM_ID_PATTERN, CTL_LIBRARY_ENTRY_SOURCE, CTL_ROOT_CAUSE_KINDS } from "../constants/ctlLibrary.constants";
import type { CtlRootCauseKind } from "../constants/ctlLibrary.constants";
import { CTL_FLOW_ENTITY_KINDS } from "./ctlFlow.model";
import type { CtlFlowEntityKind } from "./ctlFlow.model";
import { lifecycleFields } from "./ctlLibraryEntry.schemas";
import type { EntryLifecycle } from "./ctlLibraryEntry.schemas";

/*
 * Root causes (L1): what was actually wrong, once someone looked ("Rags wrapped on the impeller"). A flow's answer
 * names one (tasks.answers.causeId), or a person picks one, and it starts its fix flow. One document per cause, shared
 * by every type it applies to. Where a cause is reached from is read from the flows, never stored here.
 */

export interface CtlRootCauseLibraryDoc extends EntryLifecycle {
  _id: Types.ObjectId;
  causeId: string;
  source: typeof CTL_LIBRARY_ENTRY_SOURCE;
  name: string;
  description: string | null;
  /** The part of the equipment, such as "Mechanical rake / wiper". */
  component: string | null;
  kind: CtlRootCauseKind;
  /** The types it can be found on; empty when it can be found on any. */
  appliesTo: { entityKind: CtlFlowEntityKind; entityType: string }[];
  anyType: boolean;
  /** The flows under which a person may pick it by hand. */
  problemFlowIds: string[];
  /** The flow that fixes it, the ontology's or ours; null while it has none. */
  fixFlowId: string | null;
  /** The file and workbook row a seed loaded it from; null for one a person added. */
  seededFrom: { file: string; sha: string; sheet: string | null; row: number | null } | null;
}

const appliesToSchema = new Schema(
  { entityKind: { type: String, enum: [...CTL_FLOW_ENTITY_KINDS], required: true }, entityType: { type: String, required: true, trim: true } },
  { _id: false }
);

const seededFromSchema = new Schema(
  { file: { type: String, required: true }, sha: { type: String, required: true }, sheet: { type: String, default: null }, row: { type: Number, default: null } },
  { _id: false }
);

const ctlRootCauseLibrarySchema = new Schema<CtlRootCauseLibraryDoc>(
  {
    causeId: { type: String, required: true, match: CTL_CUSTOM_ID_PATTERN },
    source: { type: String, enum: [CTL_LIBRARY_ENTRY_SOURCE], default: CTL_LIBRARY_ENTRY_SOURCE, required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    component: { type: String, default: null },
    kind: { type: String, enum: [...CTL_ROOT_CAUSE_KINDS], default: "FAULT" },
    appliesTo: { type: [appliesToSchema], default: [] },
    anyType: { type: Boolean, default: false },
    problemFlowIds: { type: [String], default: [] },
    fixFlowId: { type: String, default: null },
    seededFrom: { type: seededFromSchema, default: null },
    ...lifecycleFields,
  },
  // read: see ctlLibraryEntry.schemas.
  { timestamps: true, read: "primary" }
);

// On the document, not on appliesTo: mongoose checks only the paths that changed, and anyType can change alone.
ctlRootCauseLibrarySchema.pre("validate", function () {
  if (this.anyType && this.appliesTo.length) this.invalidate("appliesTo", "A cause found on any type lists no types");
});

ctlRootCauseLibrarySchema.index({ causeId: 1 }, { unique: true });
// The causes of one type.
ctlRootCauseLibrarySchema.index({ "appliesTo.entityKind": 1, "appliesTo.entityType": 1 });
// The causes a person may pick under the flow an issue follows.
ctlRootCauseLibrarySchema.index({ problemFlowIds: 1 });
// The library's list: the causes still in use.
ctlRootCauseLibrarySchema.index({ retiredAt: 1 });

const CtlRootCauseLibraryModel: Model<CtlRootCauseLibraryDoc> = mongoose.model<CtlRootCauseLibraryDoc>(
  "CtlRootCauseLibrary",
  ctlRootCauseLibrarySchema,
  "ctlRootCauseLibrary"
);

export default CtlRootCauseLibraryModel;
export { CtlRootCauseLibraryModel };
