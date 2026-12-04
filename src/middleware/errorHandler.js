import { sendError } from "../utils/apiResponse.js";

/**
 * Runs when no route matched the request.
 */
export function notFoundHandler(req, res) {
  return sendError(res, {
    status: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

/**
 * Central error handler.
 *
 * Express 5 automatically passes errors from async route handlers here,
 * so route files do not need try/catch for every handler.
 *
 * Must keep all four arguments so Express recognises it as an error handler.
 */
export function errorHandler(err, req, res, next) {
  // JSON body parser errors (for example, broken JSON sent by the client).
  if (err.type === "entity.parse.failed") {
    return sendError(res, {
      status: 400,
      message: "Invalid JSON body",
    });
  }

  const status = err.status || err.statusCode || 500;

  // Log the real error on the server, but keep 500 responses generic.
  console.error(`[error] ${req.method} ${req.originalUrl}`, err);

  return sendError(res, {
    status,
    message: status === 500 ? "Internal server error" : err.message,
  });
}
