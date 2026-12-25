import type { SchemaDefinition, Types } from "mongoose";
import { Schema } from "mongoose";
import { CTL_TASK_CRITICALITIES } from "../constants/ctlWork.constants";
import type { CtlTaskCriticality } from "../constants/ctlWork.constants";
import { CTL_TEMPLATE_FREQUENCIES, CTL_TEMPLATE_SEVERITIES } from "../constants/ctlLibrary.constants";
import type { CtlTemplateFrequency, CtlTemplateSeverity } from "../constants/ctlLibrary.constants";

/*
 * What our own library entries share (L1): the fields every entry carries, and the sensors, alerts and tasks an
 * equipment type and a unit-process type both hold. They read from the primary: a screen's list
 * after an add must show it.
 *
 * The rules set here run on a document's validate() and save(). A query update (findOneAndUpdate) skips those that
 * compare two fields, so a service that edits with one validates the whole entry as a document first.
 */

export interface EntryLifecycle {
  /** Edits are compare-and-swap on it. */
  revision: number;
  /** Of the entry's content, set by whoever writes it: what an import or a task records it was made from. */
  contentHash: string | null;
  createdBy: Types.ObjectId | null;
  updatedBy: Types.ObjectId | null;
  /** Why it was added or last changed. */
  reason: string;
  /** Out of the library, but kept for the plants and work that point at it. */
  retiredAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export const lifecycleFields: SchemaDefinition = {
  revision: { type: Number, default: 0, min: 0 },
  contentHash: { type: String, default: null },
  // Null when a seed wrote it.
  createdBy: { type: Schema.Types.ObjectId, ref: "NewUser", default: null },
  updatedBy: { type: Schema.Types.ObjectId, ref: "NewUser", default: null },
  reason: { type: String, required: true, trim: true },
  retiredAt: { type: Date, default: null },
};

export interface LibrarySensor {
  purposeTag: string;
  units: string[];
  bands: unknown;
}

/** An added alert's conditional trigger, except that a formula chip names a purposeTag where a plant's names a sensorId. */
export interface TemplateTrigger {
  condition: unknown;
  clearCondition: unknown;
  firesAfter: unknown;
  clearsAfter: unknown;
}

export interface LibraryAlert {
  /** Unique within the entry and never reused: an item added at a plant names the template it came from. */
  templateId: string;
  symptomId: string | null;
  name: string;
  severity: CtlTemplateSeverity | null;
  purposeTags: string[];
  trigger: TemplateTrigger;
  flowId: string | null;
}

export interface LibraryTask {
  /** As an alert's; one id is never both an alert's and a task's. */
  templateId: string;
  name: string;
  taskType: string;
  flowId: string;
  approvalRequired: boolean;
  /** { numericValue, unit }, as an added task's; null for no deadline. */
  deadlineAfter: unknown;
  /** The task's own criticality; null takes the node's, as on an added task. */
  criticality: CtlTaskCriticality | null;
  /** In the trigger system's own terms, so an added task takes it as it is. */
  recurrence: { frequency: CtlTemplateFrequency; interval: number };
}

export interface EntryTemplates {
  sensors: LibrarySensor[];
  alerts: LibraryAlert[];
  tasks: LibraryTask[];
}

const sensorSchema = new Schema<LibrarySensor>(
  {
    purposeTag: { type: String, required: true },
    units: { type: [String], default: [] },
    bands: { type: Schema.Types.Mixed, default: null },
  },
  { _id: false, minimize: false }
);

const triggerSchema = new Schema<TemplateTrigger>(
  {
    condition: { type: Schema.Types.Mixed, required: true },
    // Required as on an added alert: the trigger resolves on it, and go live holds back an alert without one.
    clearCondition: { type: Schema.Types.Mixed, required: true },
    firesAfter: { type: Schema.Types.Mixed, default: null },
    clearsAfter: { type: Schema.Types.Mixed, default: null },
  },
  { _id: false, minimize: false }
);

const alertSchema = new Schema<LibraryAlert>(
  {
    templateId: { type: String, required: true },
    symptomId: { type: String, default: null },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    // null is listed because a mongoose enum refuses any value it does not list, null included.
    severity: { type: String, enum: [...CTL_TEMPLATE_SEVERITIES, null], default: null },
    purposeTags: { type: [String], default: [] },
    trigger: { type: triggerSchema, required: true },
    flowId: { type: String, default: null },
  },
  { _id: false, minimize: false }
);

const recurrenceSchema = new Schema<LibraryTask["recurrence"]>(
  {
    frequency: { type: String, enum: [...CTL_TEMPLATE_FREQUENCIES], required: true },
    interval: { type: Number, required: true, min: 1, validate: { validator: Number.isInteger, message: "A repeat counts whole hours, days or weeks" } },
  },
  { _id: false }
);

const taskSchema = new Schema<LibraryTask>(
  {
    templateId: { type: String, required: true },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    taskType: { type: String, required: true },
    flowId: { type: String, required: true },
    approvalRequired: { type: Boolean, default: false },
    deadlineAfter: { type: Schema.Types.Mixed, default: null },
    criticality: { type: String, enum: [...CTL_TASK_CRITICALITIES, null], default: null },
    recurrence: { type: recurrenceSchema, required: true },
  },
  { _id: false, minimize: false }
);

export const templateFields: SchemaDefinition = {
  sensors: { type: [sensorSchema], default: [] },
  alerts: { type: [alertSchema], default: [] },
  tasks: { type: [taskSchema], default: [] },
};

/** The paths of each template id already used earlier in the entry, its alerts read before its tasks. */
export const repeatedTemplateIds = ({ alerts, tasks }: Pick<EntryTemplates, "alerts" | "tasks">): string[] => {
  const seen = new Set<string>();
  const repeated: string[] = [];
  const read = (list: "alerts" | "tasks", templates: readonly { templateId: string }[]): void =>
    templates.forEach(({ templateId }, i) => {
      // A missing id is reported as missing, not as a repeat of another missing one.
      if (templateId && seen.has(templateId)) repeated.push(`${list}.${i}.templateId`);
      seen.add(templateId);
    });
  read("alerts", alerts);
  read("tasks", tasks);
  return repeated;
};
