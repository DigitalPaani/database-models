"use strict";
/**
 * Enums of the operator app's work records: CTL tasks (`ctlTasks`) and CTL issues (`ctlIssues`).
 * Same values as node-backend's operator-ui module.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CTL_FLOW_PROGRESS_STATUSES = exports.CTL_ROOT_CAUSE_VIAS = exports.CTL_LIBRARY_SOURCES = exports.CTL_TASK_CRITICALITIES = exports.CTL_SOURCE_ITEM_KINDS = exports.CTL_SOURCE_KINDS = exports.CTL_FALSE_ALARM_REASONS = exports.CTL_ISSUE_CLOSE_CODES = exports.CTL_BLOCK_REASONS = exports.CTL_SIGNOFF_DECISIONS = exports.CTL_TASK_STATUSES = exports.CTL_TASK_TYPE_FROM_LIBRARY = exports.CTL_TASK_TYPES = exports.CTL_ISSUE_CREATED_USING = exports.CTL_ISSUE_STATUSES = exports.CTL_SEVERITY_TAGS = exports.CTL_ORIGIN_TYPES = exports.CTL_STAGES = void 0;
/** Plant stage the work sits in. */
exports.CTL_STAGES = [
    "PRELIMINARY",
    "PRIMARY",
    "SECONDARY",
    "TERTIARY",
    "SLUDGE_HANDLING",
    "OTHER",
];
/** Where an issue sits. PLANT carries no id: the assetId is enough. */
exports.CTL_ORIGIN_TYPES = [
    "PLANT",
    "EQUIPMENT",
    "UNIT_PROCESS",
    "SENSOR",
];
exports.CTL_SEVERITY_TAGS = [
    "EMERGENCY",
    "MAJOR",
    "MINOR",
    "CAUTION",
];
exports.CTL_ISSUE_STATUSES = [
    "NOT_STARTED",
    "STARTED",
    "IN_PROGRESS",
    "COMPLETED",
];
/** AUTOMATIC = raised by the system; MANUAL = raised through an operator's report. */
exports.CTL_ISSUE_CREATED_USING = ["AUTOMATIC", "MANUAL"];
exports.CTL_TASK_TYPES = [
    "PREVENTIVE_MAINTENANCE",
    "ROUTINE_CHECK",
    "ROUTINE_WORK",
    "MANUAL_TESTING",
    "CALIBRATION",
    /** Fixing what a diagnosis found: the flow library's remedial_maintenance. */
    "REMEDIAL_MAINTENANCE",
];
/** The flow library's task types (ctlFlow's task.type), as the app's. Every writer maps them through this one table. */
exports.CTL_TASK_TYPE_FROM_LIBRARY = {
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
exports.CTL_TASK_STATUSES = [
    "NOT_COMPLETED",
    "IN_PROGRESS",
    "WAITING_FOR_SIGNOFF",
    "COMPLETED",
];
exports.CTL_SIGNOFF_DECISIONS = ["APPROVE", "SEND_BACK"];
/** Why someone cannot go on with a task. OTHER says nothing on its own, so it needs a note. */
exports.CTL_BLOCK_REASONS = [
    "SPARE_PART_NOT_AVAILABLE",
    "CANNOT_ISOLATE_EQUIPMENT",
    "NOT_SAFE_TO_WORK",
    "WAITING_FOR_ANOTHER_TEAM",
    "OTHER",
];
/** How an issue ended: its cause was fixed, or there was no real problem. */
exports.CTL_ISSUE_CLOSE_CODES = ["FIXED", "FALSE_ALARM"];
/** Why an issue was a false alarm. */
exports.CTL_FALSE_ALARM_REASONS = ["SENSOR_WRONG", "PLANNED_WORK", "ALREADY_FIXED"];
/** What raised a work record. PLANT_CONFIG: a trigger plant configuration wrote at go live. */
exports.CTL_SOURCE_KINDS = ["PLANT_CONFIG"];
/** The plant-config item behind the record: an imported alert or schedule, or one added at the plant. */
exports.CTL_SOURCE_ITEM_KINDS = ["ALERT", "ADDED_ALERT", "ADDED_TASK", "SCHEDULE"];
/** How much a task's lateness matters; the same three as CTL's own criticalities. */
exports.CTL_TASK_CRITICALITIES = ["CRITICAL", "ESSENTIAL", "STANDARD"];
/** Where a flow or a cause is defined: the ontology's library, or added at DigitalPaani (ctlFlowsLibrary, ctlRootCauseLibrary). */
exports.CTL_LIBRARY_SOURCES = ["ONTOLOGY", "CUSTOM"];
/** How a root cause was found: an answer in the issue's flow named it, or a person picked it. */
exports.CTL_ROOT_CAUSE_VIAS = ["ANSWER", "MANUAL"];
/** A walk through a flow: its steps are still being answered, or its last one has been. */
exports.CTL_FLOW_PROGRESS_STATUSES = ["IN_PROGRESS", "DONE"];
