import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "AI Interview Assistant",
    description:
      "Intelligent interview prep and mock interviews powered by LLMs. Handles behavioral and technical flows with real-time feedback and structured evaluation.",
    tags: ["LLM", "RAG", "Real-time"],
    year: "2024",
  },
  {
    id: "2",
    title: "Agentic Workflows",
    description:
      "Orchestration of multi-step AI agents for research and task automation. Tool use, planning, and human-in-the-loop with clean observability.",
    tags: ["Agents", "Orchestration", "Tools"],
    year: "2024",
  },
  {
    id: "3",
    title: "Digital Twin Concierge",
    description:
      "A conversational AI that mirrors David's context and preferences—schedule, priorities, and communication style—for async coordination.",
    tags: ["Agents", "SSE", "Personal AI"],
    year: "2024",
  },
];
