import express from "express";
import cors from "cors";

import { env } from "./config/env.js";
import { getDB } from "./config/db.js";
import { usersRouter } from "./modules/users/users.routes.js";
import { servicesRouter } from "./modules/services/services.routes.js";
import { bookingsRouter } from "./modules/bookings/bookings.routes.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import { sendError, sendSuccess } from "./utils/apiResponse.js";

/**
 * Creates and configures the Express app.
 * Kept separate from index.js so the app is easy to test later.
 */
export function createApp() {
  const app = express();


  // Allow the Next.js frontend to call this API.
  app.use(cors())

  // Parse JSON request bodies.
  app.use(express.json());

  // Simple health check that also confirms MongoDB is reachable.
  app.get("/api/health", async (req, res) => {
    try {
      await getDB().command({ ping: 1 });

      return sendSuccess(res, {
        message: "WashPro API is running",
        data: {
          status: "ok",
          database: "connected",
          uptime: process.uptime(),
          timestamp: new Date().toISOString(),
        },
      });
    } catch {
      return sendError(res, {
        status: 503,
        message: "Database unavailable",
      });
    }
  });

  // Feature modules. Endpoints are added inside these routers in later phases.
  app.use("/users", usersRouter);
  app.use("/services", servicesRouter);
  app.use("/bookings", bookingsRouter);

  // 404 and central error handling must be registered last.
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
