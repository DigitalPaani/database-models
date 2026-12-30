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
exports.PlantConfigGlanceModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const plantConfigGlance_constants_1 = require("../constants/plantConfigGlance.constants");
const plantConfigGlanceSchema = new mongoose_1.Schema({
    plantId: { type: mongoose_1.Schema.Types.ObjectId, required: true },
    role: { type: String, enum: [...plantConfigGlance_constants_1.GLANCE_ROLES], required: true },
    sensorIds: {
        type: [mongoose_1.Schema.Types.ObjectId],
        default: [],
        validate: { validator: (v) => v.length <= plantConfigGlance_constants_1.GLANCE_MAX_ITEMS, message: `at most ${plantConfigGlance_constants_1.GLANCE_MAX_ITEMS} items` },
    },
    rev: { type: Number, required: true, min: 1 },
    updatedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "NewUser", default: null },
}, 
// read: a save is checked against the revision just read, which a secondary may not have yet.
{ timestamps: true, read: "primary" });
plantConfigGlanceSchema.index({ plantId: 1, role: 1 }, { unique: true });
const PlantConfigGlanceModel = mongoose_1.default.model("PlantConfigGlance", plantConfigGlanceSchema, "plantConfigGlances");
exports.PlantConfigGlanceModel = PlantConfigGlanceModel;
exports.default = PlantConfigGlanceModel;
