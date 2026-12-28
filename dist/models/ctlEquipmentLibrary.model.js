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
exports.CtlEquipmentLibraryModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const ctlLibrary_constants_1 = require("../constants/ctlLibrary.constants");
const ctlWork_constants_1 = require("../constants/ctlWork.constants");
const ctlLibraryEntry_schemas_1 = require("./ctlLibraryEntry.schemas");
const ctlEquipmentLibrarySchema = new mongoose_1.Schema({
    drawingCode: { type: String, required: true, match: ctlLibrary_constants_1.CTL_DRAWING_CODE_PATTERN },
    nodeClass: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, default: null },
    // null is listed because a mongoose enum refuses any value it does not list, null included.
    criticality: { type: String, enum: [...ctlWork_constants_1.CTL_TASK_CRITICALITIES, null], default: null },
    ...ctlLibraryEntry_schemas_1.templateFields,
    ...ctlLibraryEntry_schemas_1.lifecycleFields,
}, 
// read: see ctlLibraryEntry.schemas. minimize off: a formula's empty objects are kept as sent.
{ timestamps: true, minimize: false, read: "primary" });
ctlEquipmentLibrarySchema.pre("validate", function () {
    for (const path of (0, ctlLibraryEntry_schemas_1.repeatedTemplateIds)(this))
        this.invalidate(path, "This template id is already used in the entry");
});
// Two people adding the same code at once: the second is refused.
ctlEquipmentLibrarySchema.index({ drawingCode: 1 }, { unique: true });
// The library's list, and an import's read: the entries still in use.
ctlEquipmentLibrarySchema.index({ retiredAt: 1 });
const CtlEquipmentLibraryModel = mongoose_1.default.model("CtlEquipmentLibrary", ctlEquipmentLibrarySchema, "ctlEquipmentLibrary");
exports.CtlEquipmentLibraryModel = CtlEquipmentLibraryModel;
exports.default = CtlEquipmentLibraryModel;
