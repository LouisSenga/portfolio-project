import { z } from "zod";
import { AppError } from "../../../core/errors/app-error.js";
import {
  createContactMessageSchema,
  listContactMessagesSchema,
  updateContactMessageStatusSchema,
  type ListContactMessagesInput,
} from "../models/contact-message.model.js";
import { contactMessageRepository } from "../repositories/contact-message.repository.js";

export const contactMessageService = {
  async create(payload: unknown) {
    const data = createContactMessageSchema.parse(payload);
    return contactMessageRepository.create(data);
  },

  async list(query: unknown) {
    const input: ListContactMessagesInput = listContactMessagesSchema.parse(query);
    const { items, total } = await contactMessageRepository.findMany(input);

    return {
      items,
      pagination: {
        page: input.page,
        pageSize: input.pageSize,
        total,
        totalPages: Math.ceil(total / input.pageSize),
      },
    };
  },

  async updateStatus(id: string, payload: unknown) {
    const validId = z.string().uuid("A valid message id is required.").parse(id);
    const { status } = updateContactMessageStatusSchema.parse(payload);
    const message = await contactMessageRepository.updateStatus(validId, status);

    if (!message) {
      throw new AppError("Contact message not found.", {
        statusCode: 404,
        code: "CONTACT_MESSAGE_NOT_FOUND",
      });
    }

    return message;
  },
};
