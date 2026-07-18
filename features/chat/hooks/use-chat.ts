"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { chatService } from "../services/chat.service";

export function useChatHistory(enabled: boolean) {
  return useQuery({
    queryKey: ["chat"],
    queryFn: chatService.getHistory,
    enabled,
    retry: false,
  });
}

export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (message: string) => chatService.send(message),
    onSuccess: (conversation) => {
      queryClient.setQueryData(["chat"], conversation);
    },
  });
}