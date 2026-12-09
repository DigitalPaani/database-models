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
exports.UnitProcessLibraryTypeVersionModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const equipmentLibraryTypeVersion_model_1 = require("./equipmentLibraryTypeVersion.model");
const unitProcessLibraryTypeVersionSchema = new mongoose_1.Schema({
    key: { type: String, required: true },
    version: { type: Number, required: true, min: 1 },
    action: { type: String, enum: [...equipmentLibraryTypeVersion_model_1.LIBRARY_VERSION_ACTIONS], required: true },
    snapshot: { type: mongoose_1.Schema.Types.Mixed, required: true },
    changedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: 'NewUser', default: null },
    changedByLabel: { type: String, default: '' },
    reason: { type: String, required: true, trim: true },
    summary: {
        type: new mongoose_1.Schema({
            added: { type: [String], default: [] },
            removed: { type: [String], default: [] },
            changed: { type: [String], default: [] },
            confirmed: { type: Boolean, default: false },
        }, { _id: false }),
        default: () => ({}),
    },
}, 
// minimize off: an empty object in a snapshot stays {} instead of vanishing, so a restore puts back what was there.
{ timestamps: { createdAt: true, updatedAt: false }, minimize: false });
unitProcessLibraryTypeVersionSchema.index({ key: 1, version: -1 }, { unique: true });
const blockUpdate = function (next) {
    next(new Error('unitProcessLibraryTypeVersions is append-only — publish a new version instead'));
};
unitProcessLibraryTypeVersionSchema.pre('updateOne', blockUpdate);
unitProcessLibraryTypeVersionSchema.pre('updateMany', blockUpdate);
unitProcessLibraryTypeVersionSchema.pre('findOneAndUpdate', blockUpdate);
const UnitProcessLibraryTypeVersionModel = mongoose_1.default.model('UnitProcessLibraryTypeVersion', unitProcessLibraryTypeVersionSchema, 'unitProcessLibraryTypeVersions');
exports.UnitProcessLibraryTypeVersionModel = UnitProcessLibraryTypeVersionModel;
