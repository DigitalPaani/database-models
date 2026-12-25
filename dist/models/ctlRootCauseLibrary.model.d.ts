import type { Model, Types } from "mongoose";
import { CTL_LIBRARY_ENTRY_SOURCE } from "../constants/ctlLibrary.constants";
import type { CtlRootCauseKind } from "../constants/ctlLibrary.constants";
import type { CtlFlowEntityKind } from "./ctlFlow.model";
import type { EntryLifecycle } from "./ctlLibraryEntry.schemas";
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
    appliesTo: {
        entityKind: CtlFlowEntityKind;
        entityType: string;
    }[];
    anyType: boolean;
    /** The flows under which a person may pick it by hand. */
    problemFlowIds: string[];
    /** The flow that fixes it, the ontology's or ours; null while it has none. */
    fixFlowId: string | null;
    /** The file and workbook row a seed loaded it from; null for one a person added. */
    seededFrom: {
        file: string;
        sha: string;
        sheet: string | null;
        row: number | null;
    } | null;
}
declare const CtlRootCauseLibraryModel: Model<CtlRootCauseLibraryDoc>;
export default CtlRootCauseLibraryModel;
export { CtlRootCauseLibraryModel };
//# sourceMappingURL=ctlRootCauseLibrary.model.d.ts.map