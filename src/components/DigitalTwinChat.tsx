import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAgentSSE } from "@/hooks/useAgentSSE";

const API_URL = import.meta.env.VITE_AGENT_API_URL || "/api/chat";

export function DigitalTwinChat() {
  const { messages, streamState, sendMessage, reset, error } = useAgentSSE({
    apiUrl: API_URL,
  });
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput("");
    sendMessage(trimmed);
  };

  return (
    <section id="digital-twin" className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-accent-ink mb-2">
            Digital Twin
          </h2>
          <p className="font-sans text-slate-zen">
            A conversational concierge—ask about schedule, priorities, or how David works.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl shadow-soft overflow-hidden flex flex-col min-h-[420px]"
        >
          <div className="p-4 border-b border-white/50 bg-white/30">
            <div className="flex items-center justify-between">
              <span className="font-serif text-accent-ink font-medium">David&apos;s Twin</span>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="text-xs text-slate-soft hover:text-slate-zen transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-5 min-h-[280px]">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-[240px] text-slate-soft text-sm">
                <p>Ask anything—schedule, preferences, or how to collaborate.</p>
                <p className="mt-1">Replies stream in as they’re generated.</p>
              </div>
            )}
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      m.role === "user"
                        ? "bg-accent-sage/25 text-accent-ink"
                        : "bg-paper-warm/80 text-slate-zen border border-white/50"
                    }`}
                  >
                    {m.isWaitingMaster ? (
                      <div className="flex items-center gap-2 text-slate-soft">
                        <span className="inline-block w-2 h-2 rounded-full bg-accent-sage animate-pulse-soft" />
                        <span className="text-sm italic">{m.content || "Consulting David's schedule…"}</span>
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">
                        {m.content || (m.role === "assistant" && streamState === "streaming" ? "…" : "")}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {error && (
              <p className="text-sm text-red-600/90">Something went wrong. You can try again or check the API.</p>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-t border-white/50 bg-white/30">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                disabled={streamState === "connecting" || streamState === "streaming"}
                className="flex-1 rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-accent-ink placeholder:text-slate-mute focus:outline-none focus:ring-2 focus:ring-accent-sage/40"
              />
              <button
                type="submit"
                disabled={!input.trim() || streamState === "connecting" || streamState === "streaming"}
                className="rounded-xl bg-accent-sage/30 text-accent-ink px-5 py-3 text-sm font-medium hover:bg-accent-sage/40 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Send
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

