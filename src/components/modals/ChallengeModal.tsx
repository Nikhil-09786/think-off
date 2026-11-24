"use client";

import React, { useState, useEffect } from "react";
import { Question, User } from "@/types";
import { Swords, Check, X, Clock, Flame } from "lucide-react";

interface ChallengeModalProps {
  question: Question;
  isOpen: boolean;
  onClose: () => void;
}

export default function ChallengeModal({ question, isOpen, onClose }: ChallengeModalProps) {
  const [friends, setFriends] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<string>("");
  const [customMsg, setCustomMsg] = useState(`Can you solve this ${question.difficulty} problem in under ${Math.floor(question.timeLimitSeconds / 60)} minutes?`);
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetch("/api/friends")
      .then(res => res.json())
      .then(data => {
        if (data.success && data.friends) {
          setFriends(data.friends);
          if (data.friends.length > 0) {
            setSelectedUser(data.friends[0].id);
          }
        }
      })
      .catch(() => {});
  }, []);

  if (!isOpen) return null;

  const handleSendChallenge = async () => {
    if (!selectedUser) return;
    setIsLoading(true);
    try {
      await fetch("/api/friends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetUserId: selectedUser,
          questionId: question.id,
          challengeMessage: customMsg
        })
      });
      setIsSent(true);
      setTimeout(() => {
        setIsSent(false);
        onClose();
      }, 1800);
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-surface-100 border border-surface-300 rounded-2xl shadow-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30">
              <Swords className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">1v1 Academic Duel Challenge</h3>
              <p className="text-xs text-zinc-400">Compete on accuracy, steps, and speed</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-surface-200">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Question snapshot */}
        <div className="p-3 rounded-xl bg-surface-200/80 border border-surface-300">
          <p className="text-xs font-semibold text-white line-clamp-1">{question.title}</p>
          <div className="flex items-center gap-3 mt-1.5 text-[11px] text-zinc-400">
            <span className="flex items-center gap-1 text-amber-400">
              <Clock className="w-3.5 h-3.5" /> Benchmark: {Math.floor(question.timeLimitSeconds / 60)}m
            </span>
            <span>Subject: <strong className="text-zinc-200">{question.subject}</strong></span>
          </div>
        </div>

        {/* Friend Selection */}
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-2">Select Student to Challenge</label>
          <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
            {friends.map((f) => {
              const isSelected = selectedUser === f.id;
              return (
                <button
                  type="button"
                  key={f.id}
                  onClick={() => setSelectedUser(f.id)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all text-left ${
                    isSelected
                      ? "bg-rose-500/15 border-rose-500/50 text-white"
                      : "bg-surface-200/50 border-surface-300/50 text-zinc-400 hover:bg-surface-200 hover:text-zinc-200"
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <img src={f.avatar} alt={f.name} className="w-7 h-7 rounded-lg object-cover" />
                    <div className="truncate">
                      <p className="text-xs font-semibold text-white truncate">{f.name}</p>
                      <p className="text-[10px] text-zinc-400 font-mono">@{f.username} &middot; {f.overallRating} Elo</p>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Message */}
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">Challenge Note</label>
          <input
            type="text"
            value={customMsg}
            onChange={(e) => setCustomMsg(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-rose-500"
          />
        </div>

        {/* Action Button */}
        <button
          onClick={handleSendChallenge}
          disabled={!selectedUser || isLoading || isSent}
          className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
            isSent
              ? "bg-emerald-500 text-white"
              : "bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white shadow-glow"
          }`}
        >
          {isSent ? (
            <>
              <Check className="w-4 h-4" /> Challenge Dispatched!
            </>
          ) : isLoading ? (
            "Dispatching Challenge..."
          ) : (
            <>
              <Swords className="w-4 h-4" /> Issue Academic Challenge
            </>
          )}
        </button>
      </div>
    </div>
  );
}
