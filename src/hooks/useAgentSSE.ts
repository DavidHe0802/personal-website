import { useCallback, useRef, useState } from "react";

const WAITING_TAG = "<WAITING_MASTER_AGENT>";
const WAITING_DISPLAY = "[Consulting David's schedule…]";

export interface UseAgentSSEOptions {
  apiUrl: string;
  onError?: (error: Error) => void;
}

export interface UseAgentSSEReturn {
  messages: Array<{ id: string; role: "user" | "assistant"; content: string; isWaitingMaster?: boolean }>;
  streamState: "idle" | "connecting" | "streaming" | "waiting_master" | "done" | "error";
  sendMessage: (content: string) => void;
  reset: () => void;
  error: Error | null;
}

function generateId() {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useAgentSSE({ apiUrl, onError }: UseAgentSSEOptions): UseAgentSSEReturn {
  const [messages, setMessages] = useState<UseAgentSSEReturn["messages"]>([]);
  const [streamState, setStreamState] = useState<UseAgentSSEReturn["streamState"]>("idle");
  const [error, setError] = useState<Error | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const assistantIdRef = useRef<string | null>(null);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    assistantIdRef.current = null;
    setMessages([]);
    setStreamState("idle");
    setError(null);
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || streamState === "connecting" || streamState === "streaming") return;

      const userId = generateId();
      setMessages((prev) => [...prev, { id: userId, role: "user", content: content.trim() }]);
      setStreamState("connecting");
      setError(null);
      abortRef.current = new AbortController();
      const assistantId = generateId();
      assistantIdRef.current = assistantId;

      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "", isWaitingMaster: false },
      ]);
      setStreamState("streaming");

      let buffer = "";
      let showedWaiting = false;

      try {
        const url = apiUrl.startsWith("http") ? apiUrl : `${window.location.origin}${apiUrl}`;
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: content.trim() }),
          signal: abortRef.current.signal,
        });

        if (!res.ok || !res.body) {
          throw new Error(res.statusText || "Stream request failed");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += decoder.decode(value, { stream: true });

          const lines = accumulated.split("\n");
          accumulated = lines.pop() ?? "";

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6).trim();
              if (data === "[DONE]" || data === "[done]") continue;
              if (data.includes(WAITING_TAG)) {
                const before = data.substring(0, data.indexOf(WAITING_TAG));
                const after = data.substring(data.indexOf(WAITING_TAG) + WAITING_TAG.length);
                buffer += before;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: buffer + (buffer ? "\n\n" : "") + WAITING_DISPLAY, isWaitingMaster: true }
                      : m
                  )
                );
                showedWaiting = true;
                buffer += after;
                continue;
              }
              buffer += data;
              if (showedWaiting) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId ? { ...m, content: buffer, isWaitingMaster: false } : m
                  )
                );
                showedWaiting = false;
              } else {
                setMessages((prev) =>
                  prev.map((m) => (m.id === assistantId ? { ...m, content: buffer } : m))
                );
              }
            }
          }
        }

        if (accumulated) {
          if (accumulated.startsWith("data: ")) {
            const data = accumulated.slice(6).trim();
            if (!data.includes(WAITING_TAG)) buffer += data;
          }
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: buffer, isWaitingMaster: false } : m
            )
          );
        }

        setStreamState("done");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        const e = err instanceof Error ? err : new Error(String(err));
        setError(e);
        setStreamState("error");
        onError?.(e);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content: (m.content || "") + (m.content ? "\n\n" : "") + `Error: ${e.message}`, isWaitingMaster: false }
              : m
          )
        );
      } finally {
        abortRef.current = null;
      }
    },
    [apiUrl, onError, streamState]
  );

  return { messages, streamState, sendMessage, reset, error };
}
