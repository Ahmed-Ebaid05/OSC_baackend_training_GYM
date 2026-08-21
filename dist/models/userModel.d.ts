import mongoose from "mongoose";
declare const User: mongoose.Model<{
    fullName: string;
    email: string;
    password: string;
    role: "member" | "trainer";
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    fullName: string;
    email: string;
    password: string;
    role: "member" | "trainer";
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    fullName: string;
    email: string;
    password: string;
    role: "member" | "trainer";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    fullName: string;
    email: string;
    password: string;
    role: "member" | "trainer";
}, mongoose.Document<unknown, {}, {
    fullName: string;
    email: string;
    password: string;
    role: "member" | "trainer";
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    fullName: string;
    email: string;
    password: string;
    role: "member" | "trainer";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    fullName: string;
    email: string;
    password: string;
    role: "member" | "trainer";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    fullName: string;
    email: string;
    password: string;
    role: "member" | "trainer";
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default User;
//# sourceMappingURL=userModel.d.ts.map