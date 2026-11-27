import mongoose, { Document, Types } from "mongoose";
/** A figure such as precision or detection limit, e.g. { value: 0.5, units: '%reading' } */
export interface IFigure {
    value: number;
    units?: string | null;
}
/** Option of a configuration axis. Number-shaped options are stored as numbers. */
export type ConfigOption = number | string;
/** A configuration axis declared on a purpose template, e.g. pathLength (mm) */
export interface IConfigParameter {
    name: string;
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
    when: Record<string, ConfigOption>;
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
export declare const TemplateTagSchema: mongoose.Schema<IPurposeTemplateTag, mongoose.Model<IPurposeTemplateTag, any, any, any, mongoose.Document<unknown, any, IPurposeTemplateTag> & IPurposeTemplateTag & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IPurposeTemplateTag, mongoose.Document<unknown, {}, mongoose.FlatRecord<IPurposeTemplateTag>> & mongoose.FlatRecord<IPurposeTemplateTag> & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
export declare const PurposeTemplateSchema: mongoose.Schema<IPurposeTemplateTag, mongoose.Model<IPurposeTemplateTag, any, any, any, mongoose.Document<unknown, any, IPurposeTemplateTag> & IPurposeTemplateTag & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IPurposeTemplateTag, mongoose.Document<unknown, {}, mongoose.FlatRecord<IPurposeTemplateTag>> & mongoose.FlatRecord<IPurposeTemplateTag> & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
declare const SensorRegistryModel: mongoose.Model<ISensorRegistry, {}, {}, {}, mongoose.Document<unknown, {}, ISensorRegistry> & ISensorRegistry & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export { SensorRegistryModel, ISensorRegistry };
//# sourceMappingURL=SensorRegistry.d.ts.map