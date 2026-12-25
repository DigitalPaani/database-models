import type { Model, Types } from "mongoose";
import mongoose, { Schema } from "mongoose";
import {
  DAY_MS,
  LADDER_STEPS,
  TASK_STEPS,
  TaskStep,
  TimedStep,
} from "../constants/closeTheLoop.constants";

export const TIMER_KINDS = [
  "LADDER_STEP",
  "DIGEST",
  "SWEEP",
  "HOOTER_WATCHDOG",
  "TASK_STEP",
] as const;
export type TimerKind = (typeof TIMER_KINDS)[number];

export const TIMER_STATUSES = [
  "PENDING",
  "CLAIMED",
  "DONE",
  "SKIPPED",
  "CANCELLED",
  "DEAD",
] as const;
export type TimerStatus = (typeof TIMER_STATUSES)[number];

export interface CtlTimerDoc {
  _id: Types.ObjectId;
  kind: TimerKind;
  ladderId: Types.ObjectId | null;
  issueId: Types.ObjectId | null;
  /** TASK_STEP timers only. */
  taskId?: Types.ObjectId | null;
  plantId: Types.ObjectId | null;
  step: TimedStep | TaskStep | null;
  /** The ladder's generation; on a TASK_STEP timer, which repeat it is (0 for the fixed steps). */
  generation: number;
  dueAt: Date;
  status: TimerStatus;
  leaseUntil: Date | null;
  claimedBy: string | null;
  attempts: number;
  lastError: string | null;
  completedAt: Date | null;
  singletonKey: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const TIMER_RETENTION_SECONDS = (7 * DAY_MS) / 1000;

const ctlTimerSchema = new Schema<CtlTimerDoc>(
  {
    kind: { type: String, enum: [...TIMER_KINDS], required: true },
    ladderId: { type: Schema.Types.ObjectId, default: null },
    issueId: { type: Schema.Types.ObjectId, default: null },
    taskId: { type: Schema.Types.ObjectId, default: null },
    plantId: { type: Schema.Types.ObjectId, default: null },
    step: { type: String, enum: [...LADDER_STEPS, ...TASK_STEPS, null], default: null },
    generation: { type: Number, required: true, default: 0 },
    dueAt: { type: Date, required: true },
    status: {
      type: String,
      enum: [...TIMER_STATUSES],
      required: true,
      default: "PENDING",
    },
    leaseUntil: { type: Date, default: null },
    claimedBy: { type: String, default: null },
    attempts: { type: Number, required: true, default: 0 },
    lastError: { type: String, default: null },
    completedAt: { type: Date, default: null },
    singletonKey: { type: String, default: null },
  },
  {
    timestamps: true,
  },
);

ctlTimerSchema.index({ status: 1, dueAt: 1 });
ctlTimerSchema.index({ ladderId: 1, generation: 1, status: 1 });
ctlTimerSchema.index(
  { status: 1, leaseUntil: 1 },
  { partialFilterExpression: { status: "CLAIMED" } },
);
ctlTimerSchema.index(
  { completedAt: 1 },
  { expireAfterSeconds: TIMER_RETENTION_SECONDS },
);
ctlTimerSchema.index(
  { singletonKey: 1 },
  {
    unique: true,
    partialFilterExpression: { singletonKey: { $type: "string" } },
  },
);

const CtlTimerModel: Model<CtlTimerDoc> = mongoose.model<CtlTimerDoc>(
  "CtlTimer",
  ctlTimerSchema,
  "ctlTimers",
);

export default CtlTimerModel;