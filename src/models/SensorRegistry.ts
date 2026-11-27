import mongoose, { Schema, Document, Types } from "mongoose";
import { sensorInputType } from "../constants/sensorConst";

/** A figure such as precision or detection limit, e.g. { value: 0.5, units: '%reading' } */
export interface IFigure {
  value: number;
  units?: string | null;
}

/** Option of a configuration axis. Number-shaped options are stored as numbers. */
export type ConfigOption = number | string;

/** A configuration axis declared on a purpose template, e.g. pathLength (mm) */
export interface IConfigParameter {
  name: string; // camelCase, e.g. 'pathLength', 'nominalDiameter'
  units?: string | null;
  options: ConfigOption[];
}

/** Figures that may depend on configuration */
export interface IPurposeFigures {
  precision?: IFigure;
  repeatability?: IFigure;
  detectionLimit?: IFigure;
  t90ResponseTime?: IFigure;
  resolution?: IFigure;
  drift?: IFigure;
}

/** One entry of configValues: figures that apply when the selection matches `when` */
export interface IConfigValue extends IPurposeFigures {
  when: Record<string, ConfigOption>; // { <axis name>: <option> }
  threshold?: {
    validMin?: number | null;
    validMax?: number | null;
  };
}

export interface IPurposeTemplateTag extends IPurposeFigures {
  _id?: Types.ObjectId;
  tag: string;
  dataType?: string;
  units?: string | null;
  // Present (all six keys + showCautionZone) only when isThresholdConfigured is true.
  // Keys set by configValues are null here.
  threshold?: {
    validMin?: number | null;
    validMax?: number | null;
    cautionMin?: number | null;
    cautionMax?: number | null;
    safeMin?: number | null;
    safeMax?: number | null;
    showCautionZone?: boolean;
  };
  isThresholdConfigured?: boolean;
  configParameters?: IConfigParameter[];
  configValues?: IConfigValue[];
}

interface ISensorRegistry extends Document {
  sensorName: string;
  sensorCompanyId: Types.ObjectId;
  sensorModelNumber: string;
  sensorVariant?: string | null;
  specSheet?: string;
  granularity: string[];
  purpose: string[];
  inputType: string[];
  purposeTags: string[];
  purposeTemplates?: IPurposeTemplateTag[];
}

const FigureSchema = new Schema<IFigure>(
  {
    value: { type: Number, required: true },
    units: { type: String, required: false, default: null },
  },
  { _id: false },
);

const figureFields = {
  precision: { type: FigureSchema, required: false },
  repeatability: { type: FigureSchema, required: false },
  detectionLimit: { type: FigureSchema, required: false },
  t90ResponseTime: { type: FigureSchema, required: false },
  resolution: { type: FigureSchema, required: false },
  drift: { type: FigureSchema, required: false },
};

const ConfigParameterSchema = new Schema<IConfigParameter>(
  {
    name: { type: String, required: true, trim: true },
    units: { type: String, required: false, default: null },
    // Numbers or strings
    options: { type: [Schema.Types.Mixed], required: true, default: [] },
  },
  { _id: false },
);

const ConfigValueSchema = new Schema<IConfigValue>(
  {
    // { <axis name>: <option> }; axes/options must be declared in the same
    // purpose template's configParameters (validated below)
    when: { type: Schema.Types.Mixed, required: true },
    // Only validMin / validMax; safe* and caution* don't belong in configValues
    threshold: {
      type: new Schema(
        {
          validMin: { type: Number, required: false, default: null },
          validMax: { type: Number, required: false, default: null },
        },
        { _id: false },
      ),
      required: false,
    },
    ...figureFields,
  },
  { _id: false, minimize: false },
);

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
const normalizeOption = (option: ConfigOption): string => {
  const asNumber = typeof option === "number" ? option : Number(option);
  return typeof option === "string" && (option.trim() === "" || Number.isNaN(asNumber))
    ? option
    : String(asNumber);
};

function validateConfigValues(this: IPurposeTemplateTag) {
  const declared = new Map<string, Set<string>>();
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
export const TemplateTagSchema = new Schema<IPurposeTemplateTag>(
  purposeTemplateDefinition,
  { _id: false },
);
TemplateTagSchema.pre("validate", validateConfigValues);

// Sensor registry purpose templates carry their own _id
export const PurposeTemplateSchema = new Schema<IPurposeTemplateTag>(
  purposeTemplateDefinition,
);
PurposeTemplateSchema.pre("validate", validateConfigValues);

const SensorRegistrySchema = new Schema<ISensorRegistry>(
  {
    sensorName: { type: String, required: true, trim: true },
    sensorCompanyId: {
      type: Schema.Types.ObjectId,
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
      enum: sensorInputType, // Restricts values to these three options
    },
    purposeTags: { type: [String], default: [] },
    purposeTemplates: {
      type: [PurposeTemplateSchema],
      default: [],
      required: false
    },
  },
  { timestamps: true }
);

const SensorRegistryModel = mongoose.model<ISensorRegistry>(
  "sensorRegistry",
  SensorRegistrySchema,
  "sensorRegistry"
);

export { SensorRegistryModel, ISensorRegistry };
