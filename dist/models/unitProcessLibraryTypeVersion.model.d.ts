import type { Model, Types } from 'mongoose';
import type { LibraryVersionAction, LibraryVersionSummary } from './equipmentLibraryTypeVersion.model';
/**
 * One row per change to a unit process: what it became, who changed it, why, and what moved. Append-only, as the
 * equipment library's versions: a correction is a new version, never an edit, so the history a reviewer reads is the
 * history that happened, and `snapshot` lets a bad edit be undone by publishing an old one again.
 */
export interface UnitProcessLibraryTypeVersionDoc {
    _id: Types.ObjectId;
    key: string;
    version: number;
    action: LibraryVersionAction;
    snapshot: Record<string, unknown>;
    changedBy: Types.ObjectId | null;
    changedByLabel: string;
    reason: string;
    summary: LibraryVersionSummary;
    createdAt: Date;
}
declare const UnitProcessLibraryTypeVersionModel: Model<UnitProcessLibraryTypeVersionDoc>;
export { UnitProcessLibraryTypeVersionModel };
//# sourceMappingURL=unitProcessLibraryTypeVersion.model.d.ts.map