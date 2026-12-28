import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import { CTL_PROCESS_TYPE_PATTERN } from "../constants/ctlLibrary.constants";
import { CTL_STAGES, CTL_TASK_CRITICALITIES } from "../constants/ctlWork.constants";
import type { CtlStage, CtlTaskCriticality } from "../constants/ctlWork.constants";
import { lifecycleFields, repeatedTemplateIds, templateFields } from "./ctlLibraryEntry.schemas";
import type { EntryLifecycle, EntryTemplates } from "./ctlLibraryEntry.schemas";

/** Unit-process types we added ourselves (L1): as ctlEquipmentLibrary, for the groups of a plant's configuration. */

export interface CtlUnitProcessLibraryDoc extends EntryLifecycle, EntryTemplates {
  _id: Types.ObjectId;
  /** The type the intelligence API gives the group. It has no prefix of ours, or it would never match. */
  processType: string;
  name: string;
  description: string | null;
  /** How much a plant relies on it, for a task that says nothing itself; null when nobody said. */
  criticality: CtlTaskCriticality | null;
  /** CTL's own stage, so the issues and tasks it raises need no mapping. */
  stage: CtlStage;
  /** The equipment it may hold, the ontology's or ours. */
  drawingCodes: string[];
}

const ctlUnitProcessLibrarySchema = new Schema<CtlUnitProcessLibraryDoc>(
  {
    processType: { type: String, required: true, match: CTL_PROCESS_TYPE_PATTERN },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, default: null },
    // null is listed because a mongoose enum refuses any value it does not list, null included.
    criticality: { type: String, enum: [...CTL_TASK_CRITICALITIES, null], default: null },
    stage: { type: String, enum: [...CTL_STAGES], required: true },
    drawingCodes: { type: [String], default: [] },
    ...templateFields,
    ...lifecycleFields,
  },
  // As ctlEquipmentLibrary.
  { timestamps: true, minimize: false, read: "primary" }
);

ctlUnitProcessLibrarySchema.pre("validate", function () {
  for (const path of repeatedTemplateIds(this)) this.invalidate(path, "This template id is already used in the entry");
});

// Two people adding the same type at once: the second is refused.
ctlUnitProcessLibrarySchema.index({ processType: 1 }, { unique: true });
// The library's list, and an import's read: the entries still in use.
ctlUnitProcessLibrarySchema.index({ retiredAt: 1 });

const CtlUnitProcessLibraryModel: Model<CtlUnitProcessLibraryDoc> = mongoose.model<CtlUnitProcessLibraryDoc>(
  "CtlUnitProcessLibrary",
  ctlUnitProcessLibrarySchema,
  "ctlUnitProcessLibrary"
);

export default CtlUnitProcessLibraryModel;
export { CtlUnitProcessLibraryModel };
