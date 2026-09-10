import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { requireAdminApiKey } from "../../../core/security/admin-api-key.js";
import { contactMessageController } from "../controllers/contact-message.controller.js";

const contactMessageLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: {
      code: "RATE_LIMITED",
      message: "Too many contact messages. Please try again later.",
    },
  },
});

export const publicContactMessageRouter = Router();
publicContactMessageRouter.post("/contact-messages", contactMessageLimiter, contactMessageController.create);

export const adminContactMessageRouter = Router();
adminContactMessageRouter.use(requireAdminApiKey);
adminContactMessageRouter.get("/contact-messages", contactMessageController.list);
adminContactMessageRouter.patch("/contact-messages/:id/status", contactMessageController.updateStatus);
