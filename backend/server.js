
import express from "express";
import cookieParser from "cookie-parser";
import "dotenv/config";

import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";

import { initDb } from "./src/config/initDb.js";
import authRoutes from "./src/routes/authRoutes.js";
import inventoryRoutes from "./src/routes/inventoryRoutes.js";
import appointmentRoutes from "./src/routes/appointmentRoutes.js";

const app = express();

const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(logger);

// Serve uploaded files
app.use("/uploads", express.static("uploads"));

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to FixPoint Backend",
        project: "Computer & Electronics Repair Appointment System"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "FixPoint server is running"
    });
});

// About route
app.get("/api/about", (req, res) => {
    res.json({
        project: "FixPoint",
        version: "1.0.0",
        description: "Computer and Electronics Repair Appointment System"
    });
});

// API routes
app.use("/api/auth", authRoutes);

app.use("/api/inventory", inventoryRoutes);

app.use("/api/appointments", appointmentRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
async function start() {
    try {
        await initDb();

        app.listen(PORT, () => {
            console.log(`FixPoint server running on port ${PORT}`);
        });

    } catch (error) {
    console.error("Could not start the server:");
    console.error(error);
    console.error("Error details:", error?.stack || "No stack trace available");
    process.exit(1);
}
}

start();
