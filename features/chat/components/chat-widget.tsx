"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { useChatHistory, useSendMessage } from "../hooks/use-chat";

const SUGGESTIONS = [
  "Best time to visit Sri Lanka?",
  "How do I get from Kandy to Ella?",
  "Is the tap water safe to drink?",
  "What should I pack?",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { data: conversation } = useChatHistory(open);
  const sendMessage = useSendMessage();
  const scrollRef = useRef<HTMLDivElement>(null);

  const messages = conversation?.messages ?? [];

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, sendMessage.isPending]);

  const submit = (text: string) => {
    const msg = text.trim();
    if (!msg || sendMessage.isPending) return;
    setInput("");
    sendMessage.mutate(msg);
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.5 }}
        onClick={() => setOpen((v) => !v)}
        aria-label="Chat with your guide"
        className="bg-primary fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full text-white shadow-xl transition-transform hover:scale-105"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="size-6" />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="size-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-card fixed bottom-24 right-6 z-50 flex h-[32rem] w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden rounded-3xl border shadow-2xl"
          >
            <div className="bg-primary flex items-center gap-3 p-4 text-white">
              <span className="flex size-9 items-center justify-center rounded-full bg-white/20">
                <Sparkles className="size-4" />
              </span>
              <div>
                <p className="font-semibold leading-none">LankaMate Guide</p>
                <p className="text-xs text-white/70">Your local AI companion</p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.length === 0 && (
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">
                    Ask me anything about travelling in Sri Lanka 🇱🇰
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => submit(s)}
                        className="hover:border-primary/40 hover:bg-primary/5 rounded-xl border px-3 py-2 text-left text-sm transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === "USER" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${
                      m.role === "USER"
                        ? "bg-primary text-white"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {sendMessage.isPending && (
                <div className="flex justify-start">
                  <div className="bg-muted flex gap-1 rounded-2xl px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="bg-muted-foreground/50 size-1.5 rounded-full"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t p-3">
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submit(input)}
                  placeholder="Ask your guide…"
                  className="bg-muted/50 flex-1 rounded-full px-4 py-2.5 text-sm outline-none"
                />
                <button
                  onClick={() => submit(input)}
                  disabled={!input.trim() || sendMessage.isPending}
                  aria-label="Send"
                  className="bg-primary flex size-9 shrink-0 items-center justify-center rounded-full text-white transition-opacity disabled:opacity-40"
                >
                  <Send className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}