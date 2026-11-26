import type { ErrorRequestHandler } from "express";

import { AppError } from "../utils/app-error.js";

function isMalformedJsonError(error: unknown): boolean {
  return (
    error instanceof SyntaxError &&
    "status" in error &&
    error.status === 400 &&
    "type" in error &&
    error.type === "entity.parse.failed"
  );
}
function isPayloadTooLargeError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "type" in error &&
    error.type === "entity.too.large"
  );
}
export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  next,
) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  if (isMalformedJsonError(error)) {
    res.status(400).json({
      success: false,
      message: "Invalid JSON payload",
    });

    return;
  }
  if (isPayloadTooLargeError(error)) {
    res.status(413).json({
      success: false,
      message: "Request payload too large",
    });

    return;
  }
  if (error instanceof AppError) {
    if (!error.isOperational) {
      console.error("[INTERNAL ERROR]", error);

      res.status(500).json({
        success: false,
        message: "Internal server error",
      });

      return;
    }

    res.status(error.statusCode).json({
      success: false,
      message: error.message,
      ...(error.details !== undefined && {
        errors: error.details,
      }),
    });

    return;
  }

  console.error("[UNEXPECTED ERROR]", error);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};
