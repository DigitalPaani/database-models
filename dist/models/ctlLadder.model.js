"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.LADDER_SUBJECTS = exports.LADDER_STATUSES = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const closeTheLoop_constants_1 = require("../constants/closeTheLoop.constants");
const ctlWork_constants_1 = require("../constants/ctlWork.constants");
exports.LADDER_STATUSES = ["OPEN", "CLOSED"];
/** What a ladder is about. A row written before tasks had ladders carries none, and is an issue's. */
exports.LADDER_SUBJECTS = ["ISSUE", "TASK"];
function forTask() {
    return this.subject === "TASK";
}
function forIssue() {
    return this.subject !== "TASK";
}
const readingSchema = new mongoose_1.Schema({
    value: { type: Number, required: true },
    unit: { type: String, default: "" },
    band: { type: String, default: null },
    trend: { type: String, enum: [...closeTheLoop_constants_1.READING_TRENDS, null], default: null },
}, { _id: false });
const ctlLadderSchema = new mongoose_1.Schema({
    subject: { type: String, enum: [...exports.LADDER_SUBJECTS], required: true, default: "ISSUE" },
    issueId: { type: mongoose_1.Schema.Types.ObjectId, required: forIssue },
    taskId: { type: mongoose_1.Schema.Types.ObjectId, required: forTask },
    criticality: { type: String, enum: [...ctlWork_constants_1.CTL_TASK_CRITICALITIES], required: forTask },
    dueAt: { type: Date, required: forTask },
    plantId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Plant", required: true },
    title: { type: String, required: true, default: "" },
    // Not required: Mongoose refuses '' for a required string, and a plant with no name
    // on the platform reads back as '' — every open at that plant would fail.
    plantName: { type: String, default: "" },
    severity: { type: String, enum: [...closeTheLoop_constants_1.SEVERITIES], required: forIssue },
    peakSeverity: { type: String, enum: [...closeTheLoop_constants_1.SEVERITIES], required: forIssue },
    openedAt: { type: Date, required: true },
    anchorAt: { type: Date, required: true },
    generation: { type: Number, required: true, default: 1 },
    currentStep: {
        type: String,
        enum: [...closeTheLoop_constants_1.LADDER_STEPS, ...closeTheLoop_constants_1.TASK_STEPS],
        required: true,
        default: "OPENED",
    },
    status: {
        type: String,
        enum: [...exports.LADDER_STATUSES],
        required: true,
        default: "OPEN",
    },
    startedAt: { type: Date, default: null },
    startedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "NewUser", default: null },
    handoffs: { type: [Date], required: true, default: [] },
    closedAt: { type: Date, default: null },
    lastAlertAt: { type: Date, default: null },
    lastAlertSeverity: {
        type: String,
        enum: [...closeTheLoop_constants_1.SEVERITIES, null],
        default: null,
    },
    hooterFiredAt: { type: Date, default: null },
    hooterSilencedAt: { type: Date, default: null },
    hooterSilencedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "NewUser",
        default: null,
    },
    area: { type: String, default: null },
    equipment: { type: String, default: null },
    reading: { type: readingSchema, default: null },
    closedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "NewUser", default: null },
    suppressedAlerts: { type: Number, required: true, default: 0 },
}, {
    timestamps: true,
});
// One open ladder an issue. Asking for an issue id keeps task ladders out, which have none and would all collide on
// it. The key differs from the first version of this index ({ issueId: 1 }) so both can be built side by side; the old
// one still refuses a second open task ladder until node-backend's migrateCtlLadderIndexes drops it.
ctlLadderSchema.index({ issueId: 1, status: 1 }, { unique: true, partialFilterExpression: { status: "OPEN", issueId: { $type: "objectId" } } });
// One ladder a task, open or closed: a report repeated after the task is done must not start its reminders again.
ctlLadderSchema.index({ taskId: 1 }, { unique: true, partialFilterExpression: { taskId: { $type: "objectId" } } });
ctlLadderSchema.index({ issueId: 1, createdAt: -1 });
const CtlLadderModel = mongoose_1.default.model("CtlLadder", ctlLadderSchema, "ctlLadders");
exports.default = CtlLadderModel;
