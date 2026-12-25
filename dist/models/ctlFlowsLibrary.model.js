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
exports.CtlFlowsLibraryModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const ctlLibrary_constants_1 = require("../constants/ctlLibrary.constants");
const ctlFlow_model_1 = require("./ctlFlow.model");
const ctlLibraryEntry_schemas_1 = require("./ctlLibraryEntry.schemas");
const NO_ID = { _id: false };
const ctlFlowsLibrarySchema = new mongoose_1.Schema({
    source: { type: String, enum: [ctlLibrary_constants_1.CTL_LIBRARY_ENTRY_SOURCE], default: ctlLibrary_constants_1.CTL_LIBRARY_ENTRY_SOURCE, required: true },
    entityKind: { type: String, enum: [...ctlFlow_model_1.CTL_FLOW_ENTITY_KINDS], required: true },
    entityType: { type: String, required: true, trim: true },
    flowId: { type: String, required: true, match: ctlLibrary_constants_1.CTL_CUSTOM_ID_PATTERN },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    flowType: { type: String, enum: [...ctlFlow_model_1.CTL_FLOW_TYPES], required: true },
    programme: { type: String, default: null },
    followsFlowId: { type: String, default: null },
    tasks: { type: [ctlFlow_model_1.flowTaskSchema], default: [] },
    work: { type: ctlFlow_model_1.workSchema, default: null },
    startedBy: { type: ctlFlow_model_1.startedBySchema, default: () => ({}) },
    createdAtPlantId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    seededFrom: { type: new mongoose_1.Schema({ file: { type: String, required: true }, sha: { type: String, required: true } }, NO_ID), default: null },
    ...ctlLibraryEntry_schemas_1.lifecycleFields,
}, 
// read: see ctlLibraryEntry.schemas. minimize off: an empty appliesIf is kept as sent.
{ timestamps: true, minimize: false, read: "primary" });
// One per type; it also serves "our flows of this type".
ctlFlowsLibrarySchema.index({ entityKind: 1, entityType: 1, flowId: 1 }, { unique: true });
// Whether a flow a task names exists, and every type it belongs to.
ctlFlowsLibrarySchema.index({ flowId: 1 });
// The flows an alert's symptom starts, for its type.
ctlFlowsLibrarySchema.index({ entityKind: 1, entityType: 1, "startedBy.taskFlows.symptomId": 1 });
// Where a root cause is reached from.
ctlFlowsLibrarySchema.index({ "tasks.answers.causeId": 1 });
// The library's list: the flows still in use.
ctlFlowsLibrarySchema.index({ retiredAt: 1 });
const CtlFlowsLibraryModel = mongoose_1.default.model("CtlFlowsLibrary", ctlFlowsLibrarySchema, "ctlFlowsLibrary");
exports.CtlFlowsLibraryModel = CtlFlowsLibraryModel;
exports.default = CtlFlowsLibraryModel;
