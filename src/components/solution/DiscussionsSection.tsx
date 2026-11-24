"use client";

import React, { useState, useEffect } from "react";
import { DiscussionComment } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import { MessageSquare, ThumbsUp, Send, Sparkles } from "lucide-react";

interface DiscussionsSectionProps {
  questionId: string;
}

export default function DiscussionsSection({ questionId }: DiscussionsSectionProps) {
  const [comments, setComments] = useState<DiscussionComment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/questions/${questionId}/discussions`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.discussions) {
          setComments(data.discussions);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [questionId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || submitting) return;

    setSubmitting(true);
    try {
      const res = await fetch(`/api/questions/${questionId}/discussions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newComment }),
      });
      const data = await res.json();
      if (data.success && data.comment) {
        setComments([data.comment, ...comments]);
        setNewComment("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpvote = (id: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              upvotes: c.hasUserUpvoted ? c.upvotes - 1 : c.upvotes + 1,
              hasUserUpvoted: !c.hasUserUpvoted,
            }
          : c
      )
    );
  };

  return (
    <div id="discussions" className="mt-10 pt-8 border-t border-surface-300 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-brand-500/10 text-brand-400">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Academic Discussion & Alternate Proofs</h3>
            <p className="text-xs text-zinc-400">Collaborative debate and peer reasoning</p>
          </div>
        </div>
        <span className="text-xs font-mono text-zinc-400 bg-surface-200 px-2.5 py-1 rounded-lg border border-surface-300">
          {comments.length} Contributions
        </span>
      </div>

      {/* Input Box */}
      <form onSubmit={handleSubmit} className="p-4 rounded-2xl bg-surface-100 border border-surface-300 space-y-3">
        <textarea
          rows={3}
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Share an alternative intuition, ask a conceptual doubt, or note edge-case constraints (LaTeX $...$ supported)..."
          className="w-full p-3 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 font-sans resize-none"
        />
        <div className="flex items-center justify-between pt-1">
          <p className="text-[11px] text-zinc-400">
            Tip: Wrap math formulas in single dollar signs e.g. <span className="font-mono text-brand-400">$t = \\tan(x)$</span>
          </p>
          <button
            type="submit"
            disabled={!newComment.trim() || submitting}
            className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-glow"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Post Note</span>
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-4">
        {loading ? (
          <p className="text-xs text-zinc-500 text-center py-6">Loading peer discussions...</p>
        ) : comments.length === 0 ? (
          <p className="text-xs text-zinc-500 text-center py-6">
            No discussion on this problem yet. Start the dialogue!
          </p>
        ) : (
          comments.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-2xl bg-surface-100/70 border border-surface-300 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={c.user.avatar}
                    alt={c.user.name}
                    className="w-7 h-7 rounded-lg object-cover ring-1 ring-surface-300"
                  />
                  <div>
                    <span className="text-xs font-bold text-white mr-1.5">{c.user.name}</span>
                    <span className="text-[10px] font-mono text-brand-400">@{c.user.username}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-zinc-400">{c.createdAt}</span>
                  <button
                    onClick={() => handleUpvote(c.id)}
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] border transition-colors ${
                      c.hasUserUpvoted
                        ? "bg-brand-500/20 text-brand-300 border-brand-500/40"
                        : "bg-surface-200 text-zinc-400 border-surface-300 hover:text-white"
                    }`}
                  >
                    <ThumbsUp className="w-3 h-3" />
                    <span>{c.upvotes}</span>
                  </button>
                </div>
              </div>

              <div className="text-xs text-zinc-300 leading-relaxed font-sans pl-9">
                <LatexRenderer content={c.content} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
