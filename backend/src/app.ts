import "dotenv/config";

import express from "express";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";

import rolesRouter from "./routes/roles.routes.js";
import authRouter from "./routes/auth.routes.js";
import { swaggerDocument } from "./config/swagger.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

// Middlewares
app.use(helmet());
app.use(express.json());

// API Documentation
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Routes
app.use("/api/roles", rolesRouter);
app.use("/api/auth", authRouter);

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "OK",
    message: "YoguMarket API is running",
    timestamp: new Date().toISOString(),
  });
});

// Manejo de rutas inexistentes
app.use(notFoundMiddleware);

// Manejo centralizado de errores
app.use(errorMiddleware);

export default app;
