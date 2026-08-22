import mongoose from "mongoose";
const connectDB = async () => {
    try {
        const MONGODB_URI = process.env.MONGODB_URI;
        if (!MONGODB_URI) {
            throw new Error("MONGODB_URI is not defined");
        }
        await mongoose.connect(MONGODB_URI);
        console.log("Mongo DB connected successfully");
    }
    catch (e) {
        console.log("Mongo DB connection failed:", e);
        process.exit(1);
    }
};
export default connectDB;
//# sourceMappingURL=dbConfig.js.map