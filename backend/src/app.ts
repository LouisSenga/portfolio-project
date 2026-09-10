import cors from "cors";
import express from "express";
import helmet from "helmet";
import { allowedOrigins } from "./config/env.js";
import { AppError } from "./core/errors/app-error.js";
import { errorHandler, notFoundHandler } from "./core/http/error-handler.js";
import { requestId } from "./core/http/request-id.js";
import { apiRouter } from "./routes/index.js";

export const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(requestId);
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(
        new AppError("This origin is not allowed to call the API.", {
          statusCode: 403,
          code: "CORS_ORIGIN_FORBIDDEN",
        }),
      );
    },
  }),
);
app.use(express.json({ limit: "20kb" }));
app.use("/api/v1", apiRouter);
app.use(notFoundHandler);
app.use(errorHandler);
