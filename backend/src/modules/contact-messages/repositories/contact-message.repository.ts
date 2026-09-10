import {
  ContactMessage,
  type ContactMessageStatus,
  type CreateContactMessageInput,
  type ListContactMessagesInput,
} from "../models/contact-message.model.js";

type ContactMessagePage = {
  items: ContactMessage[];
  total: number;
};

export const contactMessageRepository = {
  create(data: CreateContactMessageInput): Promise<ContactMessage> {
    return ContactMessage.create(data);
  },

  async findMany({ status, page, pageSize }: ListContactMessagesInput): Promise<ContactMessagePage> {
    const { rows: items, count } = await ContactMessage.findAndCountAll({
      where: status ? { status } : {},
      order: [["createdAt", "DESC"]],
      offset: (page - 1) * pageSize,
      limit: pageSize,
    });

    return { items, total: Array.isArray(count) ? count.length : count };
  },

  async updateStatus(id: string, status: ContactMessageStatus): Promise<ContactMessage | null> {
    const message = await ContactMessage.findByPk(id);

    if (!message) {
      return null;
    }

    message.status = status;
    await message.save();
    return message;
  },
};
