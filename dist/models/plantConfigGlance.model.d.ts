import type { Model, Types } from "mongoose";
import type { GlanceRole } from "../constants/plantConfigGlance.constants";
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
declare const PlantConfigGlanceModel: Model<PlantConfigGlanceDoc>;
export default PlantConfigGlanceModel;
export { PlantConfigGlanceModel };
//# sourceMappingURL=plantConfigGlance.model.d.ts.map