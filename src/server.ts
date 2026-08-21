import "dotenv/config";
import dns from "node:dns";
import express, { type Request, type Response } from "express";
import swaggerUi from "swagger-ui-express";
import authRoutes from "./routes/authRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import connectDB from "./config/dbConfig.js";
import specs from './config/swaggerConfig.js'
import cookieParser from "cookie-parser";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
app.use(cookieParser());
const PORT = Number(process.env.PORT) || 5000;

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/sessions", sessionRoutes);
app.use("/booking", bookingRoutes);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(specs));
app.get("/", (req: Request, res: Response) => {res.status(200).send("Hello Gym API");});
const startServer = async () => {
    try {
        await connectDB();
        console.log("MongoDB connected");
        app.listen(PORT, "0.0.0.0", () => {console.log(`Server running on port ${PORT}`);});
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();