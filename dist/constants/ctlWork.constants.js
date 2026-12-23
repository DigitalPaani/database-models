"use strict";
/**
 * Enums of the operator app's work records: CTL tasks (`ctlTasks`) and CTL issues (`ctlIssues`).
 * Same values as node-backend's operator-ui module.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CTL_BLOCK_REASONS = exports.CTL_SIGNOFF_DECISIONS = exports.CTL_TASK_STATUSES = exports.CTL_TASK_TYPES = exports.CTL_ISSUE_CREATED_USING = exports.CTL_ISSUE_STATUSES = exports.CTL_SEVERITY_TAGS = exports.CTL_ORIGIN_TYPES = exports.CTL_STAGES = void 0;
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
];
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
