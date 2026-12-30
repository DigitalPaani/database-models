import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import { GLANCE_MAX_ITEMS, GLANCE_ROLES } from "../constants/plantConfigGlance.constants";
import type { GlanceRole } from "../constants/plantConfigGlance.constants";

/*
 * Plant at a glance (collection `plantConfigGlances`): the readings one role sees first at one plant, in the order an
 * admin chose. Keyed by plant and role, never by import, so a re-import keeps it. It holds sensor ids only: a formula
 * writes to a sensor of its own, so both are picked the same way, and names, units and limits are read when the list
 * is, never copied here.
 *
 * Written only by node-backend's plant configuration, which checks each id is at the plant. Another component there
 * reads a person's list with plantAtGlance.read, not from this model: an id may name a sensor the plant no longer has.
 */

export interface PlantConfigGlanceDoc {
  _id: Types.ObjectId;
  plantId: Types.ObjectId;
  role: GlanceRole;
  sensorIds: Types.ObjectId[];
  /** Adds 1 on every save: a write conditional on it fails when another admin saved in between. */
  rev: number;
  updatedBy: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const plantConfigGlanceSchema = new Schema<PlantConfigGlanceDoc>(
  {
    plantId: { type: Schema.Types.ObjectId, required: true },
    role: { type: String, enum: [...GLANCE_ROLES], required: true },
    sensorIds: {
      type: [Schema.Types.ObjectId],
      default: [],
      validate: { validator: (v: unknown[]) => v.length <= GLANCE_MAX_ITEMS, message: `at most ${GLANCE_MAX_ITEMS} items` },
    },
    rev: { type: Number, required: true, min: 1 },
    updatedBy: { type: Schema.Types.ObjectId, ref: "NewUser", default: null },
  },
  // read: a save is checked against the revision just read, which a secondary may not have yet.
  { timestamps: true, read: "primary" }
);

plantConfigGlanceSchema.index({ plantId: 1, role: 1 }, { unique: true });

const PlantConfigGlanceModel: Model<PlantConfigGlanceDoc> = mongoose.model<PlantConfigGlanceDoc>(
  "PlantConfigGlance",
  plantConfigGlanceSchema,
  "plantConfigGlances"
);

export default PlantConfigGlanceModel;
export { PlantConfigGlanceModel };
