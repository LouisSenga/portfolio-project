import { Router } from "express";
import {
  adminContactMessageRouter,
  publicContactMessageRouter,
} from "../modules/contact-messages/routes/contact-message.routes.js";

export const apiRouter = Router();

apiRouter.get("/health", (request, response) => {
  response.json({ data: { status: "ok" } });
});

apiRouter.use(publicContactMessageRouter);
apiRouter.use("/admin", adminContactMessageRouter);
