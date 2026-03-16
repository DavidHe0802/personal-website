export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  year?: string;
}

export type ChatRole = "user" | "assistant" | "system";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  isStreaming?: boolean;
  isWaitingMaster?: boolean;
}

export type StreamState = "idle" | "connecting" | "streaming" | "waiting_master" | "done" | "error";
