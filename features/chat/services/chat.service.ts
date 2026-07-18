import { apiClient } from "@/lib/api-client";
import type { ApiResponse } from "@/lib/api-types";
import type { Conversation } from "../types/chat.types";

export const chatService = {
  async getHistory(): Promise<Conversation> {
    const { data } = await apiClient.get<ApiResponse<Conversation>>("/chat");
    return data.data;
  },

  async send(message: string): Promise<Conversation> {
    const { data } = await apiClient.post<ApiResponse<Conversation>>("/chat", {
      message,
    });
    return data.data;
  },
};