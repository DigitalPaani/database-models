import type { Model, Types } from "mongoose";
import type { CtlTaskCriticality } from "../constants/ctlWork.constants";
import type { LadderStep, ReadingTrend, Severity, TaskStep } from "../constants/closeTheLoop.constants";
export declare const LADDER_STATUSES: readonly ["OPEN", "CLOSED"];
export type LadderStatus = (typeof LADDER_STATUSES)[number];
/** What a ladder is about. A row written before tasks had ladders carries none, and is an issue's. */
export declare const LADDER_SUBJECTS: readonly ["ISSUE", "TASK"];
export type LadderSubject = (typeof LADDER_SUBJECTS)[number];
/** The measurement that crossed the rule's threshold, as the trigger sent it. Same shape on the feed, the push and the landing page. */
export interface LadderReading {
    value: number;
    unit: string;
    /** Free text on what normal looks like, e.g. "alarm above 80". */
    band: string | null;
    trend: ReadingTrend | null;
}
/** An issue's ladder. A late task's is kept in the same collection and read as CtlTaskLadderDoc. */
export interface CtlLadderDoc {
    _id: Types.ObjectId;
    subject?: LadderSubject;
    /** A task's ladder only, in place of the issue and its severity. */
    taskId?: Types.ObjectId;
    criticality?: CtlTaskCriticality;
    dueAt?: Date;
    issueId: Types.ObjectId;
    plantId: Types.ObjectId;
    title: string;
    plantName: string;
    severity: Severity;
    peakSeverity: Severity;
    openedAt: Date;
    anchorAt: Date;
    generation: number;
    currentStep: LadderStep;
    status: LadderStatus;
    startedAt: Date | null;
    /** Who holds it. Take-over moves this, and the feed shows it. */
    startedBy: Types.ObjectId | null;
    /** Hand-off times while unstarted, trimmed to HANDOFF_WINDOW_MS in the same write that adds one. */
    handoffs: Date[];
    closedAt: Date | null;
    lastAlertAt: Date | null;
    lastAlertSeverity: Severity | null;
    hooterFiredAt: Date | null;
    /**
     * When someone pressed Start on the Emergency (the alarm's "Start and silence").
     * Kept apart from the device's own acknowledgement on the HOOTER attempt: the
     * "hooter may not have sounded" watchdog must still hear about a device that
     * never answered, whoever tapped Start.
     */
    hooterSilencedAt: Date | null;
    hooterSilencedBy: Types.ObjectId | null;
    /** From the trigger's ingest payload when it sends them; null until then. */
    area: string | null;
    equipment: string | null;
    reading: LadderReading | null;
    /** Who closed the Issue, when /ingest/issue-closed says. */
    closedBy: Types.ObjectId | null;
    suppressedAlerts: number;
    createdAt: Date;
    updatedAt: Date;
}
/** A late task's ladder: a criticality and a due time where an issue has a severity. */
export type CtlTaskLadderDoc = Pick<CtlLadderDoc, "_id" | "plantId" | "title" | "plantName" | "openedAt" | "anchorAt" | "generation" | "status" | "closedAt" | "lastAlertAt" | "createdAt" | "updatedAt"> & {
    subject: "TASK";
    taskId: Types.ObjectId;
    criticality: CtlTaskCriticality;
    dueAt: Date;
    currentStep: TaskStep;
};
declare const CtlLadderModel: Model<CtlLadderDoc>;
export default CtlLadderModel;
//# sourceMappingURL=ctlLadder.model.d.ts.map