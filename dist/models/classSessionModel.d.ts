import mongoose from "mongoose";
declare const ClassSession: mongoose.Model<{
    title: string;
    trainer: mongoose.Types.ObjectId;
    startTime: NativeDate;
    endTime: NativeDate;
    capacity: number;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    title: string;
    trainer: mongoose.Types.ObjectId;
    startTime: NativeDate;
    endTime: NativeDate;
    capacity: number;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    title: string;
    trainer: mongoose.Types.ObjectId;
    startTime: NativeDate;
    endTime: NativeDate;
    capacity: number;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    title: string;
    trainer: mongoose.Types.ObjectId;
    startTime: NativeDate;
    endTime: NativeDate;
    capacity: number;
}, mongoose.Document<unknown, {}, {
    title: string;
    trainer: mongoose.Types.ObjectId;
    startTime: NativeDate;
    endTime: NativeDate;
    capacity: number;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    title: string;
    trainer: mongoose.Types.ObjectId;
    startTime: NativeDate;
    endTime: NativeDate;
    capacity: number;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    title: string;
    trainer: mongoose.Types.ObjectId;
    startTime: NativeDate;
    endTime: NativeDate;
    capacity: number;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    title: string;
    trainer: mongoose.Types.ObjectId;
    startTime: NativeDate;
    endTime: NativeDate;
    capacity: number;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default ClassSession;
//# sourceMappingURL=classSessionModel.d.ts.map