import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/app-error.js";

export const notFoundHandler: RequestHandler = (request, response) => {
  response.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: `Route ${request.method} ${request.originalUrl} not found.`,
      requestId: request.id,
    },
  });
};

export const errorHandler: ErrorRequestHandler = (error: unknown, request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  let normalizedError: unknown = error;

  if (error instanceof ZodError) {
    normalizedError = new AppError("The submitted data is invalid.", {
      statusCode: 422,
      code: "VALIDATION_ERROR",
      details: error.flatten(),
    });
  }

  const statusCode = normalizedError instanceof AppError ? normalizedError.statusCode : 500;
  const code = normalizedError instanceof AppError ? normalizedError.code : "INTERNAL_ERROR";
  const message =
    normalizedError instanceof AppError && statusCode < 500
      ? normalizedError.message
      : "An unexpected error occurred.";

  if (statusCode >= 500) {
    console.error({ error, requestId: request.id, method: request.method, path: request.path });
  }

  response.status(statusCode).json({
    error: {
      code,
      message,
      ...(normalizedError instanceof AppError && normalizedError.details
        ? { details: normalizedError.details }
        : {}),
      requestId: request.id,
    },
  });
};
