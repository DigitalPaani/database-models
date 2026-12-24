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
exports.CtlIssueModel = exports.ctlOriginSchema = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const ctlWork_constants_1 = require("../constants/ctlWork.constants");
exports.ctlOriginSchema = new mongoose_1.Schema({
    type: { type: String, enum: ctlWork_constants_1.CTL_ORIGIN_TYPES, required: true },
    id: { type: mongoose_1.Schema.Types.ObjectId, default: null },
}, { _id: false });
const ctlIssueSchema = new mongoose_1.Schema({
    assetId: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    name: { type: String, required: true, trim: true },
    origin: { type: exports.ctlOriginSchema, required: true },
    stage: { type: String, enum: ctlWork_constants_1.CTL_STAGES, required: true },
    severityTag: { type: String, enum: ctlWork_constants_1.CTL_SEVERITY_TAGS, required: true },
    status: { type: String, enum: ctlWork_constants_1.CTL_ISSUE_STATUSES, default: "NOT_STARTED" },
    createdUsing: { type: String, enum: ctlWork_constants_1.CTL_ISSUE_CREATED_USING, required: true },
    triggerComponentId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    reportId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    createdBy: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    startedBy: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    startedAt: { type: Date, default: null },
    completedBy: { type: mongoose_1.Schema.Types.ObjectId, default: null },
    completedAt: { type: Date, default: null },
    flowId: { type: mongoose_1.Schema.Types.ObjectId, default: null },
}, { timestamps: true });
ctlIssueSchema.index({ assetId: 1, status: 1, createdAt: -1 });
ctlIssueSchema.index({ assetId: 1, status: 1, completedAt: -1 });
ctlIssueSchema.index({ triggerComponentId: 1, status: 1 });
const CtlIssueModel = mongoose_1.default.model("CtlIssue", ctlIssueSchema, "ctlIssues");
exports.CtlIssueModel = CtlIssueModel;
exports.default = CtlIssueModel;
