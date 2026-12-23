/**
 * Enums of the operator app's work records: CTL tasks (`ctlTasks`) and CTL issues (`ctlIssues`).
 * Same values as node-backend's operator-ui module.
 */
/** Plant stage the work sits in. */
export declare const CTL_STAGES: readonly ["PRELIMINARY", "PRIMARY", "SECONDARY", "TERTIARY", "SLUDGE_HANDLING", "OTHER"];
export type CtlStage = (typeof CTL_STAGES)[number];
/** Where an issue sits. PLANT carries no id: the assetId is enough. */
export declare const CTL_ORIGIN_TYPES: readonly ["PLANT", "EQUIPMENT", "UNIT_PROCESS", "SENSOR"];
export type CtlOriginType = (typeof CTL_ORIGIN_TYPES)[number];
export declare const CTL_SEVERITY_TAGS: readonly ["EMERGENCY", "MAJOR", "MINOR", "CAUTION"];
export type CtlSeverityTag = (typeof CTL_SEVERITY_TAGS)[number];
export declare const CTL_ISSUE_STATUSES: readonly ["NOT_STARTED", "STARTED", "IN_PROGRESS", "COMPLETED"];
export type CtlIssueStatus = (typeof CTL_ISSUE_STATUSES)[number];
/** AUTOMATIC = raised by the system; MANUAL = raised through an operator's report. */
export declare const CTL_ISSUE_CREATED_USING: readonly ["AUTOMATIC", "MANUAL"];
export type CtlIssueCreatedUsing = (typeof CTL_ISSUE_CREATED_USING)[number];
export declare const CTL_TASK_TYPES: readonly ["PREVENTIVE_MAINTENANCE", "ROUTINE_CHECK", "ROUTINE_WORK", "MANUAL_TESTING", "CALIBRATION"];
export type CtlTaskType = (typeof CTL_TASK_TYPES)[number];
/**
 * WAITING_FOR_SIGNOFF: every flow step is done but the task needs a lead's approval
 * (approvalRequired) before it is COMPLETED.
 */
export declare const CTL_TASK_STATUSES: readonly ["NOT_COMPLETED", "IN_PROGRESS", "WAITING_FOR_SIGNOFF", "COMPLETED"];
export type CtlTaskStatus = (typeof CTL_TASK_STATUSES)[number];
export declare const CTL_SIGNOFF_DECISIONS: readonly ["APPROVE", "SEND_BACK"];
export type CtlSignoffDecision = (typeof CTL_SIGNOFF_DECISIONS)[number];
/** Why someone cannot go on with a task. OTHER says nothing on its own, so it needs a note. */
export declare const CTL_BLOCK_REASONS: readonly ["SPARE_PART_NOT_AVAILABLE", "CANNOT_ISOLATE_EQUIPMENT", "NOT_SAFE_TO_WORK", "WAITING_FOR_ANOTHER_TEAM", "OTHER"];
export type CtlBlockReason = (typeof CTL_BLOCK_REASONS)[number];
//# sourceMappingURL=ctlWork.constants.d.ts.map