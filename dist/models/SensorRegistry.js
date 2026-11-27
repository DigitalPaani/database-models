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
exports.SensorRegistryModel = exports.PurposeTemplateSchema = exports.TemplateTagSchema = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const sensorConst_1 = require("../constants/sensorConst");
const FigureSchema = new mongoose_1.Schema({
    value: { type: Number, required: true },
    units: { type: String, required: false, default: null },
}, { _id: false });
const figureFields = {
    precision: { type: FigureSchema, required: false },
    repeatability: { type: FigureSchema, required: false },
    detectionLimit: { type: FigureSchema, required: false },
    t90ResponseTime: { type: FigureSchema, required: false },
    resolution: { type: FigureSchema, required: false },
    drift: { type: FigureSchema, required: false },
};
const ConfigParameterSchema = new mongoose_1.Schema({
    name: { type: String, required: true, trim: true },
    units: { type: String, required: false, default: null },
    // Numbers or strings
    options: { type: [mongoose_1.Schema.Types.Mixed], required: true, default: [] },
}, { _id: false });
const ConfigValueSchema = new mongoose_1.Schema({
    // { <axis name>: <option> }; axes/options must be declared in the same
    // purpose template's configParameters (validated below)
    when: { type: mongoose_1.Schema.Types.Mixed, required: true },
    // Only validMin / validMax; safe* and caution* don't belong in configValues
    threshold: {
        type: new mongoose_1.Schema({
            validMin: { type: Number, required: false, default: null },
            validMax: { type: Number, required: false, default: null },
        }, { _id: false }),
        required: false,
    },
    ...figureFields,
}, { _id: false, minimize: false });
const thresholdDefinition = {
    validMin: { type: Number, required: false },
    validMax: { type: Number, required: false },
    cautionMin: { type: Number, required: false },
    cautionMax: { type: Number, required: false },
    safeMin: { type: Number, required: false },
    safeMax: { type: Number, required: false },
    showCautionZone: { type: Boolean, required: false },
};
const purposeTemplateDefinition = {
    tag: {
        type: String,
        required: true,
    },
    dataType: { type: String, required: false },
    units: { type: String, required: false },
    threshold: thresholdDefinition,
    isThresholdConfigured: { type: Boolean, required: false, default: false },
    ...figureFields,
    configParameters: {
        type: [ConfigParameterSchema],
        required: false,
        default: undefined,
    },
    configValues: {
        type: [ConfigValueSchema],
        required: false,
        default: undefined,
    },
};
/** `when` may only use axes and options declared in the template's configParameters */
// Number-shaped options are compared as numbers, so 35 and '35.0' are the same option
const normalizeOption = (option) => {
    const asNumber = typeof option === "number" ? option : Number(option);
    return typeof option === "string" && (option.trim() === "" || Number.isNaN(asNumber))
        ? option
        : String(asNumber);
};
function validateConfigValues() {
    const declared = new Map();
    for (const param of this.configParameters || []) {
        declared.set(param.name, new Set((param.options || []).map(normalizeOption)));
    }
    for (const cv of this.configValues || []) {
        for (const [axis, option] of Object.entries(cv.when || {})) {
            const options = declared.get(axis);
            if (!options) {
                throw new Error(`configValues.when uses undeclared axis '${axis}' in purpose template '${this.tag}'`);
            }
            if (!options.has(normalizeOption(option))) {
                throw new Error(`configValues.when uses undeclared option '${option}' for axis '${axis}' in purpose template '${this.tag}'`);
            }
        }
    }
}
// Shared with the manual sensors template (no _id on embedded tags)
exports.TemplateTagSchema = new mongoose_1.Schema(purposeTemplateDefinition, { _id: false });
exports.TemplateTagSchema.pre("validate", validateConfigValues);
// Sensor registry purpose templates carry their own _id
exports.PurposeTemplateSchema = new mongoose_1.Schema(purposeTemplateDefinition);
exports.PurposeTemplateSchema.pre("validate", validateConfigValues);
const SensorRegistrySchema = new mongoose_1.Schema({
    sensorName: { type: String, required: true, trim: true },
    sensorCompanyId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: "company",
    },
    sensorModelNumber: { type: String, required: true },
    sensorVariant: { type: String, required: false, default: null },
    specSheet: { type: String, required: false },
    granularity: { type: [String], required: true },
    purpose: { type: [String] },
    inputType: {
        type: [String],
        enum: sensorConst_1.sensorInputType, // Restricts values to these three options
    },
    purposeTags: { type: [String], default: [] },
    purposeTemplates: {
        type: [exports.PurposeTemplateSchema],
        default: [],
        required: false
    },
}, { timestamps: true });
const SensorRegistryModel = mongoose_1.default.model("sensorRegistry", SensorRegistrySchema, "sensorRegistry");
exports.SensorRegistryModel = SensorRegistryModel;
