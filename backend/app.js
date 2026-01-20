import express from "express";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import cors from 'cors'
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser())


app.use(
    cors({
        origin : "http://localhost:5173",
        credentials:true
    })
)
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);


export default app;
