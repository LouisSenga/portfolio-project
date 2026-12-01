import type { RequestHandler } from "express";
import { asyncHandler } from "../../../core/http/async-handler.js";
import { type ContactMessage } from "../models/contact-message.model.js";
import { contactMessageService } from "../services/contact-message.service.js";

const toContactMessageResponse = (message: ContactMessage) => ({
  id: message.id,
  name: message.name,
  email: message.email,
  subject: message.subject,
  message: message.message,
  status: message.status,
  createdAt: message.createdAt,
  updatedAt: message.updatedAt,
});

export const contactMessageController: Record<
  "create" | "list" | "updateStatus",
  RequestHandler
> = {
  create: asyncHandler(async (request, response) => {
    const message = await contactMessageService.create(request.body);

    response.status(201).json({
      data: { id: message.id, createdAt: message.createdAt },
    });
  }),

  list: asyncHandler(async (request, response) => {
    const result = await contactMessageService.list(request.query);

    response.json({
      data: result.items.map(toContactMessageResponse),
      pagination: result.pagination,
    });
  }),

  updateStatus: asyncHandler(async (request, response) => {
    const message = await contactMessageService.updateStatus(
      request.params.id as string,
      request.body,
    );

    response.json({ data: toContactMessageResponse(message) });
  }),
};
