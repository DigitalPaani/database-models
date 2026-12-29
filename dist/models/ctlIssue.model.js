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
exports.CtlIssueModel = exports.ctlReadingSchema = exports.ctlSourceSchema = exports.ctlOriginSchema = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const ctlWork_constants_1 = require("../constants/ctlWork.constants");
const closeTheLoop_constants_1 = require("../constants/closeTheLoop.constants");
const ctlFlowProgress_schemas_1 = require("./ctlFlowProgress.schemas");
/** The model an origin's id is in. Mongoose calls it with the origin, not with the issue or task that has it. */
const originModelOf = (origin) => origin?.type === "SENSOR" ? "sensors" : "LayoutEquipments";
exports.ctlOriginSchema = new mongoose_1.Schema({
    type: { type: String, enum: ctlWork_constants_1.CTL_ORIGIN_TYPES, required: true },
    id: { type: mongoose_1.Schema.Types.ObjectId, ref: originModelOf, default: null },
    entityType: { type: String, default: null },
    name: { type: String, default: null },
    processId: { type: mongoose_1.Schema.Types.ObjectId, ref: "LayoutEquipments", default: null },
    processName: { type: String, default: null },
}, { _id: false });
exports.ctlSourceSchema = new mongoose_1.Schema({
    kind: { type: String, enum: ctlWork_constants_1.CTL_SOURCE_KINDS, required: true },
    plantId: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    itemKind: { type: String, enum: ctlWork_constants_1.CTL_SOURCE_ITEM_KINDS, required: true },
    uid: { type: String, required: true },
    ruleUid: { type: String, default: null },
    importId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    triggerId: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    bindingId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
}, { _id: false });
exports.ctlReadingSchema = new mongoose_1.Schema({
    value: { type: Number, required: true },
    unit: { type: String, default: null },
    band: { type: String, default: null },
    trend: { type: String, enum: [...closeTheLoop_constants_1.READING_TRENDS, null], default: null },
}, { _id: false });
const issueSignalSchema = new mongoose_1.Schema({
    firstFiredAt: { type: Date, required: true },
    lastFiredAt: { type: Date, required: true },
    clearedAt: { type: Date, default: null },
    active: { type: Boolean, required: true },
    fireCount: { type: Number, required: true, min: 1 },
    lastEventAt: { type: Date, required: true },
    reading: { type: exports.ctlReadingSchema, default: null },
}, { _id: false });
const rootCauseSchema = new mongoose_1.Schema({
    causeId: { type: String, required: true },
    source: { type: String, enum: ctlWork_constants_1.CTL_LIBRARY_SOURCES, required: true },
    name: { type: String, default: null },
    via: { type: String, enum: ctlWork_constants_1.CTL_ROOT_CAUSE_VIAS, required: true },
    flowRef: { type: ctlFlowProgress_schemas_1.ctlFlowRefSchema, default: null },
    taskId: { type: String, default: null },
    foundBy: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    foundAt: { type: Date, required: true },
    fixFlowRef: { type: ctlFlowProgress_schemas_1.ctlFlowRefSchema, default: null },
}, { _id: false });
const closeOutcomeSchema = new mongoose_1.Schema({
    code: { type: String, enum: ctlWork_constants_1.CTL_ISSUE_CLOSE_CODES, required: true },
    reasonCode: { type: String, enum: [...ctlWork_constants_1.CTL_FALSE_ALARM_REASONS, null], default: null },
    note: { type: String, default: null },
}, { _id: false });
const issueBlockSchema = new mongoose_1.Schema({
    reason: { type: String, enum: ctlWork_constants_1.CTL_BLOCK_REASONS, required: true },
    note: { type: String, default: null },
    by: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
}, { _id: false });
const ctlIssueSchema = new mongoose_1.Schema({
    assetId: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    name: { type: String, required: true, trim: true },
    origin: { type: exports.ctlOriginSchema, required: true },
    stage: { type: String, enum: ctlWork_constants_1.CTL_STAGES, required: true },
    severityTag: { type: String, enum: ctlWork_constants_1.CTL_SEVERITY_TAGS, required: true },
    status: { type: String, enum: ctlWork_constants_1.CTL_ISSUE_STATUSES, default: "NOT_STARTED" },
    createdUsing: { type: String, enum: ctlWork_constants_1.CTL_ISSUE_CREATED_USING, required: true },
    reportId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    createdBy: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    startedBy: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    startedAt: { type: Date, default: null },
    completedBy: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    completedAt: { type: Date, default: null },
    flowId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    flowRef: { type: ctlFlowProgress_schemas_1.ctlFlowRefSchema, default: null },
    flowProgress: { type: ctlFlowProgress_schemas_1.ctlFlowProgressSchema, default: null },
    fixProgress: { type: ctlFlowProgress_schemas_1.ctlFlowProgressSchema, default: null },
    source: { type: exports.ctlSourceSchema, default: null },
    openKey: { type: String, default: null },
    signal: { type: issueSignalSchema, default: null },
    peakSeverityTag: { type: String, enum: [...ctlWork_constants_1.CTL_SEVERITY_TAGS, null], default: null },
    description: { type: String, default: null },
    symptomId: { type: String, default: null },
    rootCause: { type: rootCauseSchema, default: null },
    closeOutcome: { type: closeOutcomeSchema, default: null },
    blocked: { type: issueBlockSchema, default: null },
}, { timestamps: true });
ctlIssueSchema.index({ assetId: 1, status: 1, createdAt: -1 });
ctlIssueSchema.index({ assetId: 1, status: 1, completedAt: -1 });
// One open issue per alert. Partial on a string, so completed and manual issues (openKey null) never collide.
ctlIssueSchema.index({ openKey: 1 }, { unique: true, partialFilterExpression: { openKey: { $type: "string" } } });
// An alert's issue history.
ctlIssueSchema.index({ "source.plantId": 1, "source.uid": 1, createdAt: -1 });
const CtlIssueModel = mongoose_1.default.model("CtlIssue", ctlIssueSchema, "ctlIssues");
exports.CtlIssueModel = CtlIssueModel;
exports.default = CtlIssueModel;
