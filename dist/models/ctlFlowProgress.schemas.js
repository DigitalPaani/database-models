"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ctlFlowProgressSchema = exports.ctlFlowRefSchema = void 0;
const mongoose_1 = require("mongoose");
const ctlWork_constants_1 = require("../constants/ctlWork.constants");
const ctlFlow_model_1 = require("./ctlFlow.model");
exports.ctlFlowRefSchema = new mongoose_1.Schema({
    source: { type: String, enum: ctlWork_constants_1.CTL_LIBRARY_SOURCES, required: true },
    flowId: { type: String, required: true },
    entityKind: { type: String, enum: [...ctlFlow_model_1.CTL_FLOW_ENTITY_KINDS, null], default: null },
    entityType: { type: String, default: null },
    contentHash: { type: String, default: null },
}, { _id: false });
const flowStepRecordSchema = new mongoose_1.Schema({
    stepId: { type: String, required: true },
    stepKind: { type: String, required: true },
    answer: { type: String, default: null },
    value: { type: Number, default: null },
    note: { type: String, default: null },
    photoUrl: { type: String, default: null },
    noPhotoReason: { type: String, default: null },
    causeId: { type: String, default: null },
    nextStepId: { type: String, default: null },
    by: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
}, { _id: false });
exports.ctlFlowProgressSchema = new mongoose_1.Schema({
    flowRef: { type: exports.ctlFlowRefSchema, required: true },
    status: { type: String, enum: ctlWork_constants_1.CTL_FLOW_PROGRESS_STATUSES, required: true },
    currentStepId: { type: String, default: null },
    causeId: { type: String, default: null },
    steps: { type: [flowStepRecordSchema], default: [] },
    startedAt: { type: Date, required: true },
    endedAt: { type: Date, default: null },
}, { _id: false });
