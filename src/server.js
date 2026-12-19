import express from "express";
import dotenv from "dotenv";

import itemRoutes from "./routes/itemRoutes.js";

import { requestLogger } from "./middleware/requestLogger.js";

import {
  notFound,
  errorHandler
} from "./middleware/errorHandler.js";

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Built-in middleware
app.use(express.json());

// Custom request logger
app.use(requestLogger);

// API routes
app.use("/api/items", itemRoutes);

// 404 fallback (after all routes)
app.use(notFound);

// Centralized error handler (last)
app.use(errorHandler);

// Server port
const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
  console.log(`Campus Lost & Found API running on port ${PORT}`);
});