export interface ChatMessage {
  id: string;
  role: "USER" | "ASSISTANT";
  content: string;
  createdAt: string;
}

export interface Conversation {
  id: string | null;
  messages: ChatMessage[];
}