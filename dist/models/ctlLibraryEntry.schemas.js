"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.repeatedTemplateIds = exports.templateFields = exports.lifecycleFields = void 0;
const mongoose_1 = require("mongoose");
const ctlWork_constants_1 = require("../constants/ctlWork.constants");
const ctlLibrary_constants_1 = require("../constants/ctlLibrary.constants");
exports.lifecycleFields = {
    revision: { type: Number, default: 0, min: 0 },
    contentHash: { type: String, default: null },
    // Null when a seed wrote it.
    createdBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "NewUser", default: null },
    updatedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "NewUser", default: null },
    reason: { type: String, required: true, trim: true },
    retiredAt: { type: Date, default: null },
};
const sensorSchema = new mongoose_1.Schema({
    purposeTag: { type: String, required: true },
    units: { type: [String], default: [] },
    bands: { type: mongoose_1.Schema.Types.Mixed, default: null },
}, { _id: false, minimize: false });
const triggerSchema = new mongoose_1.Schema({
    condition: { type: mongoose_1.Schema.Types.Mixed, required: true },
    // Required as on an added alert: the trigger resolves on it, and go live holds back an alert without one.
    clearCondition: { type: mongoose_1.Schema.Types.Mixed, required: true },
    firesAfter: { type: mongoose_1.Schema.Types.Mixed, default: null },
    clearsAfter: { type: mongoose_1.Schema.Types.Mixed, default: null },
}, { _id: false, minimize: false });
const alertSchema = new mongoose_1.Schema({
    templateId: { type: String, required: true },
    symptomId: { type: String, default: null },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    // null is listed because a mongoose enum refuses any value it does not list, null included.
    severity: { type: String, enum: [...ctlLibrary_constants_1.CTL_TEMPLATE_SEVERITIES, null], default: null },
    purposeTags: { type: [String], default: [] },
    trigger: { type: triggerSchema, required: true },
    flowId: { type: String, default: null },
}, { _id: false, minimize: false });
const recurrenceSchema = new mongoose_1.Schema({
    frequency: { type: String, enum: [...ctlLibrary_constants_1.CTL_TEMPLATE_FREQUENCIES], required: true },
    interval: { type: Number, required: true, min: 1, validate: { validator: Number.isInteger, message: "A repeat counts whole hours, days or weeks" } },
}, { _id: false });
const taskSchema = new mongoose_1.Schema({
    templateId: { type: String, required: true },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    taskType: { type: String, required: true },
    flowId: { type: String, required: true },
    approvalRequired: { type: Boolean, default: false },
    deadlineAfter: { type: mongoose_1.Schema.Types.Mixed, default: null },
    criticality: { type: String, enum: [...ctlWork_constants_1.CTL_TASK_CRITICALITIES, null], default: null },
    recurrence: { type: recurrenceSchema, required: true },
}, { _id: false, minimize: false });
exports.templateFields = {
    sensors: { type: [sensorSchema], default: [] },
    alerts: { type: [alertSchema], default: [] },
    tasks: { type: [taskSchema], default: [] },
};
/** The paths of each template id already used earlier in the entry, its alerts read before its tasks. */
const repeatedTemplateIds = ({ alerts, tasks }) => {
    const seen = new Set();
    const repeated = [];
    const read = (list, templates) => templates.forEach(({ templateId }, i) => {
        // A missing id is reported as missing, not as a repeat of another missing one.
        if (templateId && seen.has(templateId))
            repeated.push(`${list}.${i}.templateId`);
        seen.add(templateId);
    });
    read("alerts", alerts);
    read("tasks", tasks);
    return repeated;
};
exports.repeatedTemplateIds = repeatedTemplateIds;
