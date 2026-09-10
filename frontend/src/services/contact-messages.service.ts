import { api } from "./api";

export type CreateContactMessageInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type CreatedContactMessage = {
  id: string;
  createdAt: string;
};

type ApiResponse<T> = {
  data: T;
};

class ContactMessagesService {
  async create(
    input: CreateContactMessageInput,
  ): Promise<CreatedContactMessage> {
    const response = await api.post<
      ApiResponse<CreatedContactMessage>,
      CreateContactMessageInput
    >("/contact-messages", input);

    return response.data;
  }
}

export const contactMessagesService = new ContactMessagesService();
