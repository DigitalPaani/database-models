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
export declare const CTL_TASK_TYPES: readonly ["PREVENTIVE_MAINTENANCE", "ROUTINE_CHECK", "ROUTINE_WORK", "MANUAL_TESTING", "CALIBRATION", "REMEDIAL_MAINTENANCE"];
export type CtlTaskType = (typeof CTL_TASK_TYPES)[number];
/** The flow library's task types (ctlFlow's task.type), as the app's. Every writer maps them through this one table. */
export declare const CTL_TASK_TYPE_FROM_LIBRARY: Readonly<Record<string, CtlTaskType>>;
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
/** How an issue ended: its cause was fixed, or there was no real problem. */
export declare const CTL_ISSUE_CLOSE_CODES: readonly ["FIXED", "FALSE_ALARM"];
export type CtlIssueCloseCode = (typeof CTL_ISSUE_CLOSE_CODES)[number];
/** Why an issue was a false alarm. */
export declare const CTL_FALSE_ALARM_REASONS: readonly ["SENSOR_WRONG", "PLANNED_WORK", "ALREADY_FIXED"];
export type CtlFalseAlarmReason = (typeof CTL_FALSE_ALARM_REASONS)[number];
/** What raised a work record. PLANT_CONFIG: a trigger plant configuration wrote at go live. */
export declare const CTL_SOURCE_KINDS: readonly ["PLANT_CONFIG"];
export type CtlSourceKind = (typeof CTL_SOURCE_KINDS)[number];
/** The plant-config item behind the record: an imported alert or schedule, or one added at the plant. */
export declare const CTL_SOURCE_ITEM_KINDS: readonly ["ALERT", "ADDED_ALERT", "ADDED_TASK", "SCHEDULE"];
export type CtlSourceItemKind = (typeof CTL_SOURCE_ITEM_KINDS)[number];
/** How much a task's lateness matters; the same three as CTL's own criticalities. */
export declare const CTL_TASK_CRITICALITIES: readonly ["CRITICAL", "ESSENTIAL", "STANDARD"];
export type CtlTaskCriticality = (typeof CTL_TASK_CRITICALITIES)[number];
/** Where a flow or a cause is defined: the ontology's library, or added at DigitalPaani (ctlFlowsLibrary, ctlRootCauseLibrary). */
export declare const CTL_LIBRARY_SOURCES: readonly ["ONTOLOGY", "CUSTOM"];
export type CtlLibrarySource = (typeof CTL_LIBRARY_SOURCES)[number];
/** How a root cause was found: an answer in the issue's flow named it, or a person picked it. */
export declare const CTL_ROOT_CAUSE_VIAS: readonly ["ANSWER", "MANUAL"];
export type CtlRootCauseVia = (typeof CTL_ROOT_CAUSE_VIAS)[number];
/** A walk through a flow: its steps are still being answered, or its last one has been. */
export declare const CTL_FLOW_PROGRESS_STATUSES: readonly ["IN_PROGRESS", "DONE"];
export type CtlFlowProgressStatus = (typeof CTL_FLOW_PROGRESS_STATUSES)[number];
//# sourceMappingURL=ctlWork.constants.d.ts.map