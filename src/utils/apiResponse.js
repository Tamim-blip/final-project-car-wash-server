/**
 * Every API response uses the same simple shape.
 *
 * Success: { success: true,  message: "...", data: ... }
 * Error:   { success: false, message: "...", errors: ... }
 */

export function sendSuccess(res, { status = 200, message = "Success", data = null } = {}) {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
}

export function sendError(res, { status = 500, message = "Something went wrong", errors = null } = {}) {
  return res.status(status).json({
    success: false,
    message,
    errors,
  });
}
