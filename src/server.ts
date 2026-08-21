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
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/booking", bookingRoutes);
app.get("/", (req: Request, res: Response) => {res.status(200).send("Hello Gym API");});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        console.log(`Swagger running on http://localhost:${PORT}/api-docs`);
    });
};

startServer();