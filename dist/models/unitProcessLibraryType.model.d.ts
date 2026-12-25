import type { Model, Types } from 'mongoose';
import type { CriticalityTier, Programme } from '../constants/equipment.constants';
import type { UnitProcessGroupKey } from '../constants/unitProcess.constants';
import type { LibraryAlert, LibraryConditionJob, LibraryReading, LibrarySchedule, NextPhase } from './equipmentLibraryType.model';
export interface UnitProcessLibraryTypeDoc {
    _id: Types.ObjectId;
    /** The stored value, fixed once created: nodes will keep it, so a rename would orphan them. */
    key: string;
    name: string;
    group: UnitProcessGroupKey;
    /** Node codes that offer this process when drawn. One code detects one live process; node-backend checks that. */
    detectedBy: string[];
    /** null until someone sets it: a seeded listing has identity only. */
    tier: CriticalityTier | null;
    expects: Programme[];
    readings: LibraryReading[];
    alerts: LibraryAlert[];
    schedules: LibrarySchedule[];
    conditionJobs: LibraryConditionJob[];
    nextPhase: NextPhase;
    confirm: string | null;
    version: number;
    seededFrom: 'unit-process-handoff' | null;
    isArchived: boolean;
    createdBy: Types.ObjectId | null;
    updatedBy: Types.ObjectId | null;
    createdAt: Date;
    updatedAt: Date;
}
declare const UnitProcessLibraryTypeModel: Model<UnitProcessLibraryTypeDoc>;
export { UnitProcessLibraryTypeModel };
//# sourceMappingURL=unitProcessLibraryType.model.d.ts.map