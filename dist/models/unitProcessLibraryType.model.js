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
exports.UnitProcessLibraryTypeModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const equipment_constants_1 = require("../constants/equipment.constants");
const unitProcess_constants_1 = require("../constants/unitProcess.constants");
const validateLibraryType_1 = require("../validators/equipment/validateLibraryType");
const equipmentLibraryType_model_1 = require("./equipmentLibraryType.model");
const unitProcessLibraryTypeSchema = new mongoose_1.Schema({
    key: { type: String, required: true, trim: true, match: unitProcess_constants_1.UNIT_PROCESS_KEY_PATTERN },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    group: { type: String, enum: [...unitProcess_constants_1.UNIT_PROCESS_GROUP_KEYS], required: true },
    detectedBy: {
        type: [{ type: String, trim: true, match: unitProcess_constants_1.DETECTOR_CODE_PATTERN }],
        validate: [
            { validator: (codes) => codes.length > 0, message: 'A unit process needs at least one code that detects it' },
            { validator: (codes) => new Set(codes).size === codes.length, message: 'A detecting code is listed twice' },
        ],
    },
    tier: { type: String, enum: [...equipment_constants_1.CRITICALITY_TIERS, null], default: null },
    expects: { type: [{ type: String, enum: [...equipment_constants_1.PROGRAMMES] }], default: [] },
    readings: { type: [equipmentLibraryType_model_1.libraryReadingSchema], default: [] },
    alerts: { type: [equipmentLibraryType_model_1.alertSchema], default: [] },
    schedules: { type: [equipmentLibraryType_model_1.scheduleSchema], default: [] },
    conditionJobs: { type: [equipmentLibraryType_model_1.conditionJobSchema], default: [] },
    nextPhase: { type: equipmentLibraryType_model_1.nextPhaseSchema, default: () => ({}) },
    confirm: { type: String, default: null },
    version: { type: Number, required: true, default: 1, min: 1 },
    seededFrom: { type: String, enum: ['unit-process-handoff', null], default: null },
    isArchived: { type: Boolean, default: false },
    createdBy: { type: mongoose_1.Schema.Types.ObjectId, ref: 'NewUser', default: null },
    updatedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: 'NewUser', default: null },
}, { timestamps: true });
// The equipment rules, read as for a vessel: every unit process holds the water (or sludge) it is read in, so a pH
// probe on it is on the process and can never wait in nextPhase. It has no form rules.
unitProcessLibraryTypeSchema.pre('validate', function () {
    (0, validateLibraryType_1.validateLibraryType)({
        code: this.key,
        holdsWater: true,
        formRules: [],
        readings: this.readings,
        alerts: this.alerts,
        schedules: this.schedules,
        conditionJobs: this.conditionJobs,
        nextPhase: this.nextPhase,
    })
        .filter((v) => v.code === 'RULE')
        .forEach((v) => this.invalidate(v.path, v.message));
});
unitProcessLibraryTypeSchema.index({ key: 1 }, { unique: true });
unitProcessLibraryTypeSchema.index({ detectedBy: 1 });
const UnitProcessLibraryTypeModel = mongoose_1.default.model('UnitProcessLibraryType', unitProcessLibraryTypeSchema, 'unitProcessLibraryTypes');
exports.UnitProcessLibraryTypeModel = UnitProcessLibraryTypeModel;
