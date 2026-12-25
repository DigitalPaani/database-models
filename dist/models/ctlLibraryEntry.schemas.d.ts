import type { SchemaDefinition, Types } from "mongoose";
import type { CtlTaskCriticality } from "../constants/ctlWork.constants";
import type { CtlTemplateFrequency, CtlTemplateSeverity } from "../constants/ctlLibrary.constants";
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
export declare const lifecycleFields: SchemaDefinition;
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
    recurrence: {
        frequency: CtlTemplateFrequency;
        interval: number;
    };
}
export interface EntryTemplates {
    sensors: LibrarySensor[];
    alerts: LibraryAlert[];
    tasks: LibraryTask[];
}
export declare const templateFields: SchemaDefinition;
/** The paths of each template id already used earlier in the entry, its alerts read before its tasks. */
export declare const repeatedTemplateIds: ({ alerts, tasks }: Pick<EntryTemplates, "alerts" | "tasks">) => string[];
//# sourceMappingURL=ctlLibraryEntry.schemas.d.ts.map