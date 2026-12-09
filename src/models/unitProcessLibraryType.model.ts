import type { HydratedDocument, Model, Types } from 'mongoose';
import mongoose, { Schema } from 'mongoose';
import { CRITICALITY_TIERS, PROGRAMMES } from '../constants/equipment.constants';
import type { CriticalityTier, Programme } from '../constants/equipment.constants';
import { DETECTOR_CODE_PATTERN, UNIT_PROCESS_GROUP_KEYS, UNIT_PROCESS_KEY_PATTERN } from '../constants/unitProcess.constants';
import type { UnitProcessGroupKey } from '../constants/unitProcess.constants';
import { validateLibraryType } from '../validators/equipment/validateLibraryType';
import { alertSchema, conditionJobSchema, libraryReadingSchema, nextPhaseSchema, scheduleSchema } from './equipmentLibraryType.model';
import type { LibraryAlert, LibraryConditionJob, LibraryReading, LibrarySchedule, NextPhase } from './equipmentLibraryType.model';

/*
 * The unit process library: one document per unit process, the treatment step at an atomic node (hand-off, tasks 2
 * and 7). Its identity — key, name, group and the node codes that detect it — is data admins add to and edit; its
 * content has the equipment listing's structure (readings, alerts, tasks), separate from the equipment that takes part.
 *
 * The content keeps the equipment library's rules: an alert or a condition job reads a reading on the process itself,
 * and whatever needs a pipe waits in nextPhase. Like the equipment library, the hook runs on save() and validate()
 * only, so an update-based write must validate() its candidate first, as node-backend's service does.
 */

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

const unitProcessLibraryTypeSchema = new Schema<UnitProcessLibraryTypeDoc>(
  {
    key: { type: String, required: true, trim: true, match: UNIT_PROCESS_KEY_PATTERN },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    group: { type: String, enum: [...UNIT_PROCESS_GROUP_KEYS], required: true },
    detectedBy: {
      type: [{ type: String, trim: true, match: DETECTOR_CODE_PATTERN }],
      validate: [
        { validator: (codes: string[]): boolean => codes.length > 0, message: 'A unit process needs at least one code that detects it' },
        { validator: (codes: string[]): boolean => new Set(codes).size === codes.length, message: 'A detecting code is listed twice' },
      ],
    },
    tier: { type: String, enum: [...CRITICALITY_TIERS, null], default: null },
    expects: { type: [{ type: String, enum: [...PROGRAMMES] }], default: [] },
    readings: { type: [libraryReadingSchema], default: [] },
    alerts: { type: [alertSchema], default: [] },
    schedules: { type: [scheduleSchema], default: [] },
    conditionJobs: { type: [conditionJobSchema], default: [] },
    nextPhase: { type: nextPhaseSchema, default: (): Partial<NextPhase> => ({}) },
    confirm: { type: String, default: null },
    version: { type: Number, required: true, default: 1, min: 1 },
    seededFrom: { type: String, enum: ['unit-process-handoff', null], default: null },
    isArchived: { type: Boolean, default: false },
    createdBy: { type: Schema.Types.ObjectId, ref: 'NewUser', default: null },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'NewUser', default: null },
  },
  { timestamps: true }
);

// The equipment rules, read as for a vessel: every unit process holds the water (or sludge) it is read in, so a pH
// probe on it is on the process and can never wait in nextPhase. It has no form rules.
unitProcessLibraryTypeSchema.pre('validate', function (this: HydratedDocument<UnitProcessLibraryTypeDoc>) {
  validateLibraryType({
    code: this.key,
    holdsWater: true,
    formRules: [],
    readings: this.readings,
    alerts: this.alerts,
    schedules: this.schedules,
    conditionJobs: this.conditionJobs,
    nextPhase: this.nextPhase,
  })
    .filter((v) => v.code === 'RULE')
    .forEach((v) => this.invalidate(v.path, v.message));
});

unitProcessLibraryTypeSchema.index({ key: 1 }, { unique: true });
unitProcessLibraryTypeSchema.index({ detectedBy: 1 });

const UnitProcessLibraryTypeModel: Model<UnitProcessLibraryTypeDoc> = mongoose.model<UnitProcessLibraryTypeDoc>(
  'UnitProcessLibraryType',
  unitProcessLibraryTypeSchema,
  'unitProcessLibraryTypes'
);

export { UnitProcessLibraryTypeModel };
