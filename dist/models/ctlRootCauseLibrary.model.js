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
exports.CtlRootCauseLibraryModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const ctlLibrary_constants_1 = require("../constants/ctlLibrary.constants");
const ctlFlow_model_1 = require("./ctlFlow.model");
const ctlLibraryEntry_schemas_1 = require("./ctlLibraryEntry.schemas");
const appliesToSchema = new mongoose_1.Schema({ entityKind: { type: String, enum: [...ctlFlow_model_1.CTL_FLOW_ENTITY_KINDS], required: true }, entityType: { type: String, required: true, trim: true } }, { _id: false });
const seededFromSchema = new mongoose_1.Schema({ file: { type: String, required: true }, sha: { type: String, required: true }, sheet: { type: String, default: null }, row: { type: Number, default: null } }, { _id: false });
const ctlRootCauseLibrarySchema = new mongoose_1.Schema({
    causeId: { type: String, required: true, match: ctlLibrary_constants_1.CTL_CUSTOM_ID_PATTERN },
    source: { type: String, enum: [ctlLibrary_constants_1.CTL_LIBRARY_ENTRY_SOURCE], default: ctlLibrary_constants_1.CTL_LIBRARY_ENTRY_SOURCE, required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    component: { type: String, default: null },
    kind: { type: String, enum: [...ctlLibrary_constants_1.CTL_ROOT_CAUSE_KINDS], default: "FAULT" },
    appliesTo: { type: [appliesToSchema], default: [] },
    anyType: { type: Boolean, default: false },
    problemFlowIds: { type: [String], default: [] },
    fixFlowId: { type: String, default: null },
    seededFrom: { type: seededFromSchema, default: null },
    ...ctlLibraryEntry_schemas_1.lifecycleFields,
}, 
// read: see ctlLibraryEntry.schemas.
{ timestamps: true, read: "primary" });
// On the document, not on appliesTo: mongoose checks only the paths that changed, and anyType can change alone.
ctlRootCauseLibrarySchema.pre("validate", function () {
    if (this.anyType && this.appliesTo.length)
        this.invalidate("appliesTo", "A cause found on any type lists no types");
});
ctlRootCauseLibrarySchema.index({ causeId: 1 }, { unique: true });
// The causes of one type.
ctlRootCauseLibrarySchema.index({ "appliesTo.entityKind": 1, "appliesTo.entityType": 1 });
// The causes a person may pick under the flow an issue follows.
ctlRootCauseLibrarySchema.index({ problemFlowIds: 1 });
// The library's list: the causes still in use.
ctlRootCauseLibrarySchema.index({ retiredAt: 1 });
const CtlRootCauseLibraryModel = mongoose_1.default.model("CtlRootCauseLibrary", ctlRootCauseLibrarySchema, "ctlRootCauseLibrary");
exports.CtlRootCauseLibraryModel = CtlRootCauseLibraryModel;
exports.default = CtlRootCauseLibraryModel;
