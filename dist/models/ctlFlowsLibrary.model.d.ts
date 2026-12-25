import type { Model, Types } from "mongoose";
import { CTL_LIBRARY_ENTRY_SOURCE } from "../constants/ctlLibrary.constants";
import { CTL_FLOW_TYPES } from "./ctlFlow.model";
import type { CtlFlowEntityKind, IFlowMaintenanceSchedule, IFlowTask, IFlowTrigger, IFlowWork } from "./ctlFlow.model";
import type { EntryLifecycle } from "./ctlLibraryEntry.schemas";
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
    startedBy: {
        maintenanceSchedules: IFlowMaintenanceSchedule[];
        taskFlows: IFlowTrigger[];
    };
    /** The plant whose setup added it, as history only; null from the library screen. */
    createdAtPlantId: Types.ObjectId | null;
    /** The file a seed loaded it from; null for one a person added. */
    seededFrom: {
        file: string;
        sha: string;
    } | null;
}
declare const CtlFlowsLibraryModel: Model<CtlFlowsLibraryDoc>;
export default CtlFlowsLibraryModel;
export { CtlFlowsLibraryModel };
//# sourceMappingURL=ctlFlowsLibrary.model.d.ts.map