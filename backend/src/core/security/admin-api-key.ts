import { timingSafeEqual } from "node:crypto";
import type { RequestHandler } from "express";
import { env } from "../../config/env.js";
import { AppError } from "../errors/app-error.js";

export const requireAdminApiKey: RequestHandler = (request, response, next) => {
  if (!env.ADMIN_API_KEY) {
    next(
      new AppError("The administration API is not configured.", {
        statusCode: 503,
        code: "ADMIN_API_UNAVAILABLE",
      }),
    );
    return;
  }

  const providedKey = request.get("x-admin-api-key");
  const expected = Buffer.from(env.ADMIN_API_KEY);
  const received = Buffer.from(providedKey ?? "");
  const matches = expected.length === received.length && timingSafeEqual(expected, received);

  if (!matches) {
    next(
      new AppError("A valid administrator API key is required.", {
        statusCode: 401,
        code: "UNAUTHORIZED",
      }),
    );
    return;
  }

  next();
};
