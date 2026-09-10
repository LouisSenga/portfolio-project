"use client";

import { useMutation } from "@tanstack/react-query";
import { contactMessagesService } from "@/services/contact-messages.service";

export function useCreateContactMessage() {
  return useMutation({
    mutationKey: ["contact-messages", "create"],
    mutationFn: contactMessagesService.create,
  });
}
