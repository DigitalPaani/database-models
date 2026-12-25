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
exports.workSchema = exports.startedBySchema = exports.flowTaskSchema = exports.CTL_FLOW_TYPES = exports.CTL_FLOW_ENTITY_KINDS = exports.CtlFlowModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
/**
 * CTL flows (collection `ctlFlows`): the ready-made steps an operator follows for a unit process type (activated_sludge,
 * anaerobic_treatment, …) or an equipment class (Blower, Motor, …), with what starts them
 * (maintenance schedules, symptoms) and the work they take.
 *
 * One document is one flow of one unit process type or equipment class. The same flowId can belong to
 * several types (a shared flow is stored once per type), so a flow is known by
 * (entityKind, entityType, flowId). `contractVersion` is the flow library's version the flow was loaded
 * from ("3.0.0"), so flows from an older library can be told apart.
 *
 * Read the flows of a type with: CtlFlowModel.find({ entityKind: "UNIT_PROCESS", entityType: "activated_sludge" })
 */
/** What the flow belongs to. */
const CTL_FLOW_ENTITY_KINDS = ["UNIT_PROCESS", "EQUIPMENT"];
exports.CTL_FLOW_ENTITY_KINDS = CTL_FLOW_ENTITY_KINDS;
/**
 * Values seen in the source data, kept as plain strings in the schema so a new value from the
 * flow library does not break a load: flowType maintenance | remedial | diagnostic; task taskType
 * routine_check | remedial_maintenance | preventative_maintenance | calibration | manual_testing |
 * routine_work; stepKind action | question | reading | wait; evidence photo | photo_optional;
 * schedule basis calendar | run_hours | whichever_first.
 */
const CTL_FLOW_TYPES = ["maintenance", "remedial", "diagnostic"];
exports.CTL_FLOW_TYPES = CTL_FLOW_TYPES;
const quantitySchema = new mongoose_1.Schema({
    numericValue: { type: Number, required: true },
    unit: { type: String, required: true },
}, { _id: false });
const answerSchema = new mongoose_1.Schema({
    answer: { type: String, required: true },
    nextTaskId: { type: String, default: null },
    causeId: { type: String, default: null },
    openNote: { type: String, default: null },
}, { _id: false });
const flowTaskSchema = new mongoose_1.Schema({
    taskId: { type: String, required: true },
    name: { type: String, default: null },
    description: { type: String, default: null },
    taskType: { type: String, required: true },
    workKind: { type: String, default: null },
    stepKind: { type: String, default: null },
    evidence: { type: [String], default: [] },
    purposeTag: { type: String, default: null },
    answers: { type: [answerSchema], default: [] },
    threshold: { type: Number, default: null },
    waitDuration: { type: quantitySchema, default: null },
    requiresVerification: { type: Boolean, default: false },
    opens: { type: [String], default: [] },
}, { _id: false });
exports.flowTaskSchema = flowTaskSchema;
const workSchema = new mongoose_1.Schema({
    labourHours: { type: Number, default: null },
    parts: { type: mongoose_1.Schema.Types.Mixed, default: null },
    performedBy: { type: String, default: null },
    statutory: { type: Boolean, default: false },
    requiresVerification: { type: Boolean, default: false },
}, { _id: false });
exports.workSchema = workSchema;
const quantityIntervalsSchema = new mongoose_1.Schema({
    critical: { type: quantitySchema, required: true },
    essential: { type: quantitySchema, required: true },
    standard: { type: quantitySchema, required: true },
}, { _id: false });
const runHourIntervalsSchema = new mongoose_1.Schema({
    critical: { type: Number, required: true },
    essential: { type: Number, required: true },
    standard: { type: Number, required: true },
}, { _id: false });
const maintenanceScheduleSchema = new mongoose_1.Schema({
    appliesIf: { type: mongoose_1.Schema.Types.Mixed, default: null },
    basis: { type: String, required: true },
    intervals: { type: quantityIntervalsSchema, default: null },
    runHourIntervals: { type: runHourIntervalsSchema, default: null },
    runHourSource: {
        type: new mongoose_1.Schema({
            method: { type: String, required: true },
            sensorId: { type: mongoose_1.Schema.Types.ObjectId, ref: "sensors", default: null },
        }, { _id: false }),
        default: null,
    },
    countFrom: { type: String, default: null },
}, { _id: false });
const triggerSchema = new mongoose_1.Schema({
    appliesIf: { type: mongoose_1.Schema.Types.Mixed, default: null },
    symptomId: { type: String, required: true },
}, { _id: false });
const startedBySchema = new mongoose_1.Schema({
    maintenanceSchedules: { type: [maintenanceScheduleSchema], default: [] },
    taskFlows: { type: [triggerSchema], default: [] },
}, { _id: false });
exports.startedBySchema = startedBySchema;
const ctlFlowSchema = new mongoose_1.Schema({
    contractVersion: { type: String, required: true, trim: true },
    entityKind: { type: String, enum: CTL_FLOW_ENTITY_KINDS, required: true },
    entityType: { type: String, required: true, trim: true },
    flowId: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    flowType: { type: String, required: true },
    programme: { type: String, default: null },
    followsFlowId: { type: String, default: null },
    tasks: { type: [flowTaskSchema], default: [] },
    work: { type: workSchema, default: null },
    startedBy: {
        type: startedBySchema,
        default: () => ({ maintenanceSchedules: [], taskFlows: [] }),
    },
}, { timestamps: true });
// One flow per type; and "the flows of this type (of this flowType)".
ctlFlowSchema.index({ entityKind: 1, entityType: 1, flowId: 1 }, { unique: true });
ctlFlowSchema.index({ entityKind: 1, entityType: 1, flowType: 1 });
// Every type a shared flow belongs to.
ctlFlowSchema.index({ flowId: 1 });
const CtlFlowModel = mongoose_1.default.model("CtlFlow", ctlFlowSchema, "ctlFlows");
exports.CtlFlowModel = CtlFlowModel;
