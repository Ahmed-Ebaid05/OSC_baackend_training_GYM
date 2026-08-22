import mongoose from "mongoose";
declare const Booking: mongoose.Model<{
    session: mongoose.Types.ObjectId;
    member: mongoose.Types.ObjectId;
    status: "booked" | "cancelled";
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    session: mongoose.Types.ObjectId;
    member: mongoose.Types.ObjectId;
    status: "booked" | "cancelled";
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    session: mongoose.Types.ObjectId;
    member: mongoose.Types.ObjectId;
    status: "booked" | "cancelled";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    session: mongoose.Types.ObjectId;
    member: mongoose.Types.ObjectId;
    status: "booked" | "cancelled";
}, mongoose.Document<unknown, {}, {
    session: mongoose.Types.ObjectId;
    member: mongoose.Types.ObjectId;
    status: "booked" | "cancelled";
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    session: mongoose.Types.ObjectId;
    member: mongoose.Types.ObjectId;
    status: "booked" | "cancelled";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    session: mongoose.Types.ObjectId;
    member: mongoose.Types.ObjectId;
    status: "booked" | "cancelled";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    session: mongoose.Types.ObjectId;
    member: mongoose.Types.ObjectId;
    status: "booked" | "cancelled";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default Booking;
//# sourceMappingURL=bookingModel.d.ts.map