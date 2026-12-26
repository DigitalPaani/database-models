/**
 * Enums of the operator app's work records: CTL tasks (`ctlTasks`) and CTL issues (`ctlIssues`).
 * Same values as node-backend's operator-ui module.
 */

/** Plant stage the work sits in. */
export const CTL_STAGES = [
  "PRELIMINARY",
  "PRIMARY",
  "SECONDARY",
  "TERTIARY",
  "SLUDGE_HANDLING",
  "OTHER",
] as const;
export type CtlStage = (typeof CTL_STAGES)[number];

/** Where an issue sits. PLANT carries no id: the assetId is enough. */
export const CTL_ORIGIN_TYPES = [
  "PLANT",
  "EQUIPMENT",
  "UNIT_PROCESS",
  "SENSOR",
] as const;
export type CtlOriginType = (typeof CTL_ORIGIN_TYPES)[number];

export const CTL_SEVERITY_TAGS = [
  "EMERGENCY",
  "MAJOR",
  "MINOR",
  "CAUTION",
] as const;
export type CtlSeverityTag = (typeof CTL_SEVERITY_TAGS)[number];

export const CTL_ISSUE_STATUSES = [
  "NOT_STARTED",
  "STARTED",
  "IN_PROGRESS",
  "COMPLETED",
] as const;
export type CtlIssueStatus = (typeof CTL_ISSUE_STATUSES)[number];

/** AUTOMATIC = raised by the system; MANUAL = raised through an operator's report. */
export const CTL_ISSUE_CREATED_USING = ["AUTOMATIC", "MANUAL"] as const;
export type CtlIssueCreatedUsing = (typeof CTL_ISSUE_CREATED_USING)[number];

export const CTL_TASK_TYPES = [
  "PREVENTIVE_MAINTENANCE",
  "ROUTINE_CHECK",
  "ROUTINE_WORK",
  "MANUAL_TESTING",
  "CALIBRATION",
  /** Fixing what a diagnosis found: the flow library's remedial_maintenance. */
  "REMEDIAL_MAINTENANCE",
] as const;
export type CtlTaskType = (typeof CTL_TASK_TYPES)[number];

/** The flow library's task types (ctlFlow's task.type), as the app's. Every writer maps them through this one table. */
export const CTL_TASK_TYPE_FROM_LIBRARY: Readonly<Record<string, CtlTaskType>> = {
  routine_check: "ROUTINE_CHECK",
  remedial_maintenance: "REMEDIAL_MAINTENANCE",
  preventative_maintenance: "PREVENTIVE_MAINTENANCE",
  calibration: "CALIBRATION",
  manual_testing: "MANUAL_TESTING",
  routine_work: "ROUTINE_WORK",
};

/**
 * WAITING_FOR_SIGNOFF: every flow step is done but the task needs a lead's approval
 * (approvalRequired) before it is COMPLETED.
 */
export const CTL_TASK_STATUSES = [
  "NOT_COMPLETED",
  "IN_PROGRESS",
  "WAITING_FOR_SIGNOFF",
  "COMPLETED",
] as const;
export type CtlTaskStatus = (typeof CTL_TASK_STATUSES)[number];

export const CTL_SIGNOFF_DECISIONS = ["APPROVE", "SEND_BACK"] as const;
export type CtlSignoffDecision = (typeof CTL_SIGNOFF_DECISIONS)[number];

/** Why someone cannot go on with a task. OTHER says nothing on its own, so it needs a note. */
export const CTL_BLOCK_REASONS = [
  "SPARE_PART_NOT_AVAILABLE",
  "CANNOT_ISOLATE_EQUIPMENT",
  "NOT_SAFE_TO_WORK",
  "WAITING_FOR_ANOTHER_TEAM",
  "OTHER",
] as const;
export type CtlBlockReason = (typeof CTL_BLOCK_REASONS)[number];

/** How an issue ended: its cause was fixed, or there was no real problem. */
export const CTL_ISSUE_CLOSE_CODES = ["FIXED", "FALSE_ALARM"] as const;
export type CtlIssueCloseCode = (typeof CTL_ISSUE_CLOSE_CODES)[number];

/** Why an issue was a false alarm. */
export const CTL_FALSE_ALARM_REASONS = ["SENSOR_WRONG", "PLANNED_WORK", "ALREADY_FIXED"] as const;
export type CtlFalseAlarmReason = (typeof CTL_FALSE_ALARM_REASONS)[number];

/** What raised a work record. PLANT_CONFIG: a trigger plant configuration wrote at go live. */
export const CTL_SOURCE_KINDS = ["PLANT_CONFIG"] as const;
export type CtlSourceKind = (typeof CTL_SOURCE_KINDS)[number];

/** The plant-config item behind the record: an imported alert or schedule, or one added at the plant. */
export const CTL_SOURCE_ITEM_KINDS = ["ALERT", "ADDED_ALERT", "ADDED_TASK", "SCHEDULE"] as const;
export type CtlSourceItemKind = (typeof CTL_SOURCE_ITEM_KINDS)[number];

/** How much a task's lateness matters; the same three as CTL's own criticalities. */
export const CTL_TASK_CRITICALITIES = ["CRITICAL", "ESSENTIAL", "STANDARD"] as const;
export type CtlTaskCriticality = (typeof CTL_TASK_CRITICALITIES)[number];

/** Where a flow or a cause is defined: the ontology's library, or added at DigitalPaani (ctlFlowsLibrary, ctlRootCauseLibrary). */
export const CTL_LIBRARY_SOURCES = ["ONTOLOGY", "CUSTOM"] as const;
export type CtlLibrarySource = (typeof CTL_LIBRARY_SOURCES)[number];

/** How a root cause was found: an answer in the issue's flow named it, or a person picked it. */
export const CTL_ROOT_CAUSE_VIAS = ["ANSWER", "MANUAL"] as const;
export type CtlRootCauseVia = (typeof CTL_ROOT_CAUSE_VIAS)[number];

/** A walk through a flow: its steps are still being answered, or its last one has been. */
export const CTL_FLOW_PROGRESS_STATUSES = ["IN_PROGRESS", "DONE"] as const;
export type CtlFlowProgressStatus = (typeof CTL_FLOW_PROGRESS_STATUSES)[number];
