import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import { CTL_DRAWING_CODE_PATTERN } from "../constants/ctlLibrary.constants";
import { CTL_TASK_CRITICALITIES } from "../constants/ctlWork.constants";
import type { CtlTaskCriticality } from "../constants/ctlWork.constants";
import { lifecycleFields, repeatedTemplateIds, templateFields } from "./ctlLibraryEntry.schemas";
import type { EntryLifecycle, EntryTemplates } from "./ctlLibraryEntry.schemas";

/*
 * Equipment types we added ourselves (L1), beside the ontology's, which are read live and never stored. Global: any
 * plant may use one, so there is no plantId. See ctlLibraryEntry.schemas for what they share with unit-process types.
 */

export interface CtlEquipmentLibraryDoc extends EntryLifecycle, EntryTemplates {
  _id: Types.ObjectId;
  /** The code an import works out for a machine from our layout. It has no prefix of ours, or it would never match. */
  drawingCode: string;
  /** An ontology class, whose alerts and flows the type then takes, or a new one of ours. */
  nodeClass: string;
  name: string;
  description: string | null;
  /** How much a plant relies on it, for a task that says nothing itself; null when nobody said. */
  criticality: CtlTaskCriticality | null;
}

const ctlEquipmentLibrarySchema = new Schema<CtlEquipmentLibraryDoc>(
  {
    drawingCode: { type: String, required: true, match: CTL_DRAWING_CODE_PATTERN },
    nodeClass: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, default: null },
    // null is listed because a mongoose enum refuses any value it does not list, null included.
    criticality: { type: String, enum: [...CTL_TASK_CRITICALITIES, null], default: null },
    ...templateFields,
    ...lifecycleFields,
  },
  // read: see ctlLibraryEntry.schemas. minimize off: a formula's empty objects are kept as sent.
  { timestamps: true, minimize: false, read: "primary" }
);

ctlEquipmentLibrarySchema.pre("validate", function () {
  for (const path of repeatedTemplateIds(this)) this.invalidate(path, "This template id is already used in the entry");
});

// Two people adding the same code at once: the second is refused.
ctlEquipmentLibrarySchema.index({ drawingCode: 1 }, { unique: true });
// The library's list, and an import's read: the entries still in use.
ctlEquipmentLibrarySchema.index({ retiredAt: 1 });

const CtlEquipmentLibraryModel: Model<CtlEquipmentLibraryDoc> = mongoose.model<CtlEquipmentLibraryDoc>(
  "CtlEquipmentLibrary",
  ctlEquipmentLibrarySchema,
  "ctlEquipmentLibrary"
);

export default CtlEquipmentLibraryModel;
export { CtlEquipmentLibraryModel };
