import type { Model, Types } from 'mongoose';
import mongoose, { Schema } from 'mongoose';
import { LIBRARY_VERSION_ACTIONS } from './equipmentLibraryTypeVersion.model';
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

const unitProcessLibraryTypeVersionSchema = new Schema<UnitProcessLibraryTypeVersionDoc>(
  {
    key: { type: String, required: true },
    version: { type: Number, required: true, min: 1 },
    action: { type: String, enum: [...LIBRARY_VERSION_ACTIONS], required: true },
    snapshot: { type: Schema.Types.Mixed, required: true },
    changedBy: { type: Schema.Types.ObjectId, ref: 'NewUser', default: null },
    changedByLabel: { type: String, default: '' },
    reason: { type: String, required: true, trim: true },
    summary: {
      type: new Schema<LibraryVersionSummary>(
        {
          added: { type: [String], default: [] },
          removed: { type: [String], default: [] },
          changed: { type: [String], default: [] },
          confirmed: { type: Boolean, default: false },
        },
        { _id: false }
      ),
      default: (): Partial<LibraryVersionSummary> => ({}),
    },
  },
  // minimize off: an empty object in a snapshot stays {} instead of vanishing, so a restore puts back what was there.
  { timestamps: { createdAt: true, updatedAt: false }, minimize: false }
);

unitProcessLibraryTypeVersionSchema.index({ key: 1, version: -1 }, { unique: true });

const blockUpdate = function (next: (err?: Error) => void): void {
  next(new Error('unitProcessLibraryTypeVersions is append-only — publish a new version instead'));
};
unitProcessLibraryTypeVersionSchema.pre('updateOne', blockUpdate);
unitProcessLibraryTypeVersionSchema.pre('updateMany', blockUpdate);
unitProcessLibraryTypeVersionSchema.pre('findOneAndUpdate', blockUpdate);

const UnitProcessLibraryTypeVersionModel: Model<UnitProcessLibraryTypeVersionDoc> = mongoose.model<UnitProcessLibraryTypeVersionDoc>(
  'UnitProcessLibraryTypeVersion',
  unitProcessLibraryTypeVersionSchema,
  'unitProcessLibraryTypeVersions'
);

export { UnitProcessLibraryTypeVersionModel };
