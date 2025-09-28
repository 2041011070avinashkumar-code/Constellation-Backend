import express from "express";
import cors from "cors";
import morgan from "morgan";
import "express-async-errors";
import authRoutes from "./routes/authRoutes";
import githubRoutes from "./routes/githubRoutes";
import projectRoutes from "./routes/projectRoutes";
import activityRoutes from "./routes/activityRoutes";
import adminRoutes from "./routes/adminRoutes";
import { errorHandler } from "./middlewares/errorMiddleware";

const app = express();
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/github", githubRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/activity", activityRoutes);
app.use("/api/admin", adminRoutes);

app.use(errorHandler);

export default app;
