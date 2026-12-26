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
exports.CtlTaskModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const ctlWork_constants_1 = require("../constants/ctlWork.constants");
const ctlIssue_model_1 = require("./ctlIssue.model");
const ctlFlowProgress_schemas_1 = require("./ctlFlowProgress.schemas");
const taskSignalSchema = new mongoose_1.Schema({
    firedAt: { type: Date, required: true },
    reading: { type: ctlIssue_model_1.ctlReadingSchema, default: null },
}, { _id: false });
const signoffSchema = new mongoose_1.Schema({
    decision: { type: String, enum: ctlWork_constants_1.CTL_SIGNOFF_DECISIONS, required: true },
    by: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
    reason: { type: String, default: null },
}, { _id: false });
const blockedSchema = new mongoose_1.Schema({
    reason: { type: String, enum: ctlWork_constants_1.CTL_BLOCK_REASONS, required: true },
    note: { type: String, default: null },
    by: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
}, { _id: false });
const intervalSchema = new mongoose_1.Schema({
    numericValue: { type: Number, required: true },
    unit: { type: String, required: true },
}, { _id: false });
const recurrenceSchema = new mongoose_1.Schema({
    basis: { type: String, required: true },
    interval: { type: intervalSchema, default: null },
    runHourInterval: { type: intervalSchema, default: null },
}, { _id: false });
const workSchema = new mongoose_1.Schema({
    statutory: { type: Boolean, default: false },
    performedBy: { type: String, default: null },
}, { _id: false });
const ctlTaskSchema = new mongoose_1.Schema({
    assetId: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ctlWork_constants_1.CTL_TASK_TYPES, required: true },
    deadline: { type: Date, required: true },
    taskFlowId: { type: String, required: true },
    stage: { type: String, enum: ctlWork_constants_1.CTL_STAGES, required: true },
    approvalRequired: { type: Boolean, default: false },
    status: { type: String, enum: ctlWork_constants_1.CTL_TASK_STATUSES, default: "NOT_COMPLETED" },
    startedBy: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    startedAt: { type: Date, default: null },
    stepsCompletedAt: { type: Date, default: null },
    stepsCompletedBy: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    completedAt: { type: Date, default: null },
    signoff: { type: signoffSchema, default: null },
    blocked: { type: blockedSchema, default: null },
    createdBy: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    flowId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    source: { type: ctlIssue_model_1.ctlSourceSchema, default: null },
    occurrenceKey: { type: String, default: null },
    origin: { type: ctlIssue_model_1.ctlOriginSchema, default: null },
    scheduledFor: { type: Date, default: null },
    flowRef: { type: ctlFlowProgress_schemas_1.ctlFlowRefSchema, default: null },
    flowProgress: { type: ctlFlowProgress_schemas_1.ctlFlowProgressSchema, default: null },
    issueId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    signal: { type: taskSignalSchema, default: null },
    criticality: { type: String, enum: [...ctlWork_constants_1.CTL_TASK_CRITICALITIES, null], default: null },
    recurrence: { type: recurrenceSchema, default: null },
    work: { type: workSchema, default: null },
}, { timestamps: true });
ctlTaskSchema.index({ assetId: 1, status: 1, deadline: 1 });
ctlTaskSchema.index({ assetId: 1, status: 1, completedAt: -1 });
// One task per occurrence; tasks with no key (null) never collide.
ctlTaskSchema.index({ occurrenceKey: 1 }, { unique: true, partialFilterExpression: { occurrenceKey: { $type: "string" } } });
// An item's task history.
ctlTaskSchema.index({ "source.plantId": 1, "source.uid": 1, createdAt: -1 });
const CtlTaskModel = mongoose_1.default.model("CtlTask", ctlTaskSchema, "ctlTasks");
exports.CtlTaskModel = CtlTaskModel;
exports.default = CtlTaskModel;
