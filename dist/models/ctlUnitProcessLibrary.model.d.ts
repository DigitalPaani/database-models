import type { Model, Types } from "mongoose";
import type { CtlStage } from "../constants/ctlWork.constants";
import type { EntryLifecycle, EntryTemplates } from "./ctlLibraryEntry.schemas";
/** Unit-process types we added ourselves (L1): as ctlEquipmentLibrary, for the groups of a plant's configuration. */
export interface CtlUnitProcessLibraryDoc extends EntryLifecycle, EntryTemplates {
    _id: Types.ObjectId;
    /** The type the intelligence API gives the group. It has no prefix of ours, or it would never match. */
    processType: string;
    name: string;
    description: string | null;
    /** CTL's own stage, so the issues and tasks it raises need no mapping. */
    stage: CtlStage;
    /** The equipment it may hold, the ontology's or ours. */
    drawingCodes: string[];
}
declare const CtlUnitProcessLibraryModel: Model<CtlUnitProcessLibraryDoc>;
export default CtlUnitProcessLibraryModel;
export { CtlUnitProcessLibraryModel };
//# sourceMappingURL=ctlUnitProcessLibrary.model.d.ts.map