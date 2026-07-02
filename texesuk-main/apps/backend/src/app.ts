import express, { type Express } from "express";
import compression from "compression";
import helmet from "helmet";
import cors from "cors";
import { config } from "./config/index.js";
import {
  requestIdMiddleware,
  requestLoggerMiddleware,
  notFoundMiddleware,
  errorHandlerMiddleware,
} from "./core/middlewares/index.js";
import { apiRouter } from "./modules/index.js";

const app: Express = express();

// Security headers
app.use(helmet());

// CORS
app.use(cors(config.cors));

// Compression
app.use(compression());

// Body parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Request tracking
app.use(requestIdMiddleware);
app.use(requestLoggerMiddleware);

// API routes
app.use("/api/v1", apiRouter);

// 404 handler
app.use(notFoundMiddleware);

// Error handler
app.use(errorHandlerMiddleware);

export { app };
