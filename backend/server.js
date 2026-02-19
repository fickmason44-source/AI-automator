import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import automationRoutes from "./routes/automation.js";
import templatesRoutes from "./routes/templates.js";
import { startScheduler } from "./services/scheduler.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/automation", automationRoutes);
app.use("/templates", templatesRoutes);

// Root
app.get("/", (req,res)=>res.send("AI Automation Backend Running"));

// Start Scheduler
startScheduler();

app.listen(process.env.PORT || 5000, ()=>console.log("Server running"));
