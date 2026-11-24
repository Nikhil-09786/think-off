"use client";

import React, { useState, useEffect, useRef } from "react";
import { AiTeacherMessage } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import { useAuth } from "@/lib/auth-context";
import { 
  Bot, 
  Send, 
  Sparkles, 
  BookOpen, 
  BrainCircuit, 
  Target, 
  History, 
  Lightbulb, 
  CheckCircle2, 
  ArrowRight 
} from "lucide-react";

export default function AiTeacherPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<AiTeacherMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/ai-teacher")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.messages) {
          setMessages(data.messages);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const handleSendMessage = async (text?: string, action?: string) => {
    const messageToSend = text || input;
    if (!messageToSend.trim() && !action) return;

    if (!action) {
      setInput("");
      // Optimistic user message
      const tempUserMsg: AiTeacherMessage = {
        id: `temp_${Date.now()}`,
        role: "user",
        content: messageToSend,
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, tempUserMsg]);
    }

    setSending(true);
    try {
      const res = await fetch("/api/ai-teacher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageToSend, action }),
      });
      const data = await res.json();
      if (data.success && data.message) {
        setMessages((prev) => [...prev, data.message]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-6 px-4 sm:px-6 h-[calc(100vh-80px)] flex flex-col space-y-4 animate-fade-in">
      {/* Top Header Card */}
      <div className="p-4 rounded-2xl bg-surface-100 border border-surface-300 flex flex-wrap items-center justify-between gap-4 shrink-0 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-violet flex items-center justify-center text-white shadow-glow">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold text-white">Think-Off AI Personal Mentor</h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Active &bull; {user.examCategory}
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Personalized to your {user.totalSubmissions} submissions &middot; Diagnostic Strengths: {user.strongTopics.slice(0, 2).join(", ")}
            </p>
          </div>
        </div>

        {/* Quick Diagnostic Pill */}
        <div className="hidden sm:flex items-center gap-2 bg-surface-200/60 px-3 py-1.5 rounded-xl border border-surface-300 text-xs">
          <Target className="w-3.5 h-3.5 text-accent-cyan" />
          <span className="text-zinc-300">
            Target Focus: <strong className="text-white">{user.weakTopics[0] || "Advanced Mechanics"}</strong>
          </span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4 rounded-3xl bg-surface-100/60 border border-surface-300/80">
        {loading ? (
          <div className="text-center py-16 text-zinc-500 text-xs animate-pulse">
            Loading your personalized learning history & mentor memory...
          </div>
        ) : (
          messages.map((msg) => {
            const isAssistant = msg.role === "assistant";
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${
                  isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${
                    isAssistant
                      ? "bg-brand-500/20 border border-brand-500/40 text-brand-300 shadow-glow"
                      : "bg-surface-300 text-white"
                  }`}
                >
                  {isAssistant ? <Bot className="w-4 h-4" /> : user.name[0]}
                </div>

                {/* Message Bubble */}
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-3 ${
                    isAssistant
                      ? "bg-surface-200/90 border border-surface-300 text-zinc-200 shadow-sm"
                      : "bg-brand-600 text-white font-medium"
                  }`}
                >
                  <LatexRenderer content={msg.content} />

                  {/* Reference Citations */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="pt-2 border-t border-surface-300/60 space-y-2">
                      <p className="text-[11px] font-bold text-brand-300 uppercase tracking-wider flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" /> Authorized Educational Source Reference
                      </p>
                      {msg.citations.map((cite, i) => (
                        <div
                          key={i}
                          className="p-2.5 rounded-xl bg-surface-100 border border-surface-300/80 text-[11px] space-y-1"
                        >
                          <div className="font-semibold text-white">{cite.title} &middot; <span className="text-zinc-400 font-normal">{cite.source}</span></div>
                          <p className="text-zinc-400 italic">"{cite.excerpt}"</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Suggested Action Chips */}
                  {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {msg.suggestedActions.map((act, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleSendMessage(act.label, act.action)}
                          className="px-3 py-1.5 rounded-xl bg-brand-500/15 hover:bg-brand-500/25 border border-brand-500/30 text-brand-300 text-[11px] font-medium transition-colors flex items-center gap-1.5"
                        >
                          <Sparkles className="w-3 h-3 text-brand-400" />
                          <span>{act.label}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  <p className="text-[10px] text-zinc-500 text-right">{msg.timestamp}</p>
                </div>
              </div>
            );
          })
        )}

        {sending && (
          <div className="flex gap-3 max-w-xl mr-auto">
            <div className="w-8 h-8 rounded-xl bg-brand-500/20 border border-brand-500/40 text-brand-300 flex items-center justify-center">
              <Bot className="w-4 h-4 animate-pulse" />
            </div>
            <div className="p-4 rounded-2xl bg-surface-200 border border-surface-300 text-xs text-zinc-400 animate-pulse flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-brand-400 animate-spin" />
              <span>Analyzing academic resources and formulating step-wise explanation...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-2.5 rounded-2xl bg-surface-100 border border-surface-300 flex items-center gap-2 shrink-0 shadow-xl"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a conceptual doubt, request an Olympiad practice problem, or diagnose a mistake..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 font-sans"
        />
        <button
          type="submit"
          disabled={!input.trim() || sending}
          className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-2 shadow-glow transition-all shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Ask AI Tutor</span>
        </button>
      </form>
    </div>
  );
}
