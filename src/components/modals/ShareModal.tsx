"use client";

import React, { useState } from "react";
import { Question } from "@/types";
import { Copy, Check, Share2, MessageCircle, Send, X } from "lucide-react";

interface ShareModalProps {
  question: Question;
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ question, isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const url = typeof window !== "undefined" 
    ? `${window.location.origin}/questions/${question.id}` 
    : `https://thinkoff.edu/questions/${question.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `Challenge on Think-Off: ${question.title} (${question.examCategory} ${question.subject})\n\nCan you solve it? Solve & compete here: ${url}`
  )}`;

  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(
    `[Think-Off] ${question.title} - ${question.subject}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-surface-100 border border-surface-300 rounded-2xl shadow-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-brand-500/10 text-brand-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Share Academic Question</h3>
              <p className="text-xs text-zinc-400">Invite peers to test their problem-solving</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-surface-200">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Question Mini Card */}
        <div className="p-3.5 rounded-xl bg-surface-200/70 border border-surface-300/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400">
            {question.examCategory} &middot; {question.subject}
          </span>
          <p className="text-xs font-semibold text-white mt-1 line-clamp-2">{question.title}</p>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-zinc-400">
            <span>Accuracy: <strong className="text-emerald-400">{question.accuracy}%</strong></span>
            <span>Difficulty: <strong className="text-amber-400">{question.difficulty}</strong></span>
          </div>
        </div>

        {/* Copy Link Input */}
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">Direct Problem Link</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={url}
              className="flex-1 px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs font-mono text-zinc-300 select-all focus:outline-none"
            />
            <button
              onClick={handleCopy}
              className="px-3.5 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-medium flex items-center gap-1.5 transition-colors shadow-glow shrink-0"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        {/* Share buttons */}
        <div className="pt-2 grid grid-cols-2 gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 text-xs font-medium transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-400 text-xs font-medium transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Telegram</span>
          </a>
        </div>
      </div>
    </div>
  );
}
