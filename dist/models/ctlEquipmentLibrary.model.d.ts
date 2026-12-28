import type { Model, Types } from "mongoose";
import type { CtlTaskCriticality } from "../constants/ctlWork.constants";
import type { EntryLifecycle, EntryTemplates } from "./ctlLibraryEntry.schemas";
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
declare const CtlEquipmentLibraryModel: Model<CtlEquipmentLibraryDoc>;
export default CtlEquipmentLibraryModel;
export { CtlEquipmentLibraryModel };
//# sourceMappingURL=ctlEquipmentLibrary.model.d.ts.map