"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Question, Submission } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import { CheckCircle2, Clock, ThumbsUp, X, Sparkles, FileText, ArrowRight } from "lucide-react";

interface SolutionsDrawerProps {
  question: Question;
  isOpen: boolean;
  onClose: () => void;
}

export default function SolutionsDrawer({ question, isOpen, onClose }: SolutionsDrawerProps) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetch(`/api/submissions?questionId=${question.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.submissions) {
            setSubmissions(data.submissions);
          }
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [isOpen, question.id]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-xl h-full bg-surface-100 border-l border-surface-300 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-surface-300 flex items-center justify-between bg-surface-200/50">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brand-500/20 text-brand-400 border border-brand-500/30">
                Peer Review
              </span>
              <span className="text-xs text-zinc-400">{submissions.length} Submissions</span>
            </div>
            <h3 className="text-sm font-bold text-white mt-1 truncate max-w-sm">{question.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-surface-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Submissions */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {loading ? (
            <div className="text-center py-12 text-zinc-500 text-xs animate-pulse">
              Retrieving verified peer submissions...
            </div>
          ) : submissions.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-surface-200 border border-surface-300 flex items-center justify-center text-zinc-500">
                <FileText className="w-6 h-6" />
              </div>
              <p className="text-xs text-zinc-300 font-medium">No peer submissions yet.</p>
              <p className="text-[11px] text-zinc-500 max-w-xs mx-auto">
                Be the first student to crack this problem and claim the top solver rank!
              </p>
              <Link
                href={`/questions/${question.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold shadow-glow transition-all"
              >
                Solve First <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            submissions.map((sub) => (
              <div
                key={sub.id}
                className="p-5 rounded-2xl bg-surface-200/60 border border-surface-300 space-y-4 hover:border-zinc-500 transition-all"
              >
                {/* Author row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img src={sub.user.avatar} alt={sub.user.name} className="w-9 h-9 rounded-xl object-cover ring-1 ring-brand-500/30" />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white">{sub.user.name}</span>
                        <span className="text-[10px] font-mono text-brand-400">@{sub.user.username}</span>
                      </div>
                      <p className="text-[10px] text-zinc-400">
                        Rating: <strong className="text-accent-cyan font-mono">{sub.user.overallRating}</strong> &middot; {sub.solutionType.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" /> {sub.aiEvaluation.overallScore}% Score
                    </span>
                    <p className="text-[10px] text-zinc-500 mt-1 flex items-center justify-end gap-1">
                      <Clock className="w-3 h-3" /> {Math.floor(sub.timeTakenSeconds / 60)}m {sub.timeTakenSeconds % 60}s
                    </p>
                  </div>
                </div>

                {/* Solution Content Preview */}
                <div className="p-3.5 rounded-xl bg-surface-100 border border-surface-300/60 font-mono text-xs overflow-x-auto text-zinc-300 max-h-56">
                  {sub.typedContent ? (
                    <LatexRenderer content={sub.typedContent} />
                  ) : sub.ocrResult?.rawText ? (
                    <LatexRenderer content={sub.ocrResult.rawText} />
                  ) : (
                    <p className="text-zinc-500 italic">Handwritten solution page attached.</p>
                  )}
                </div>

                {/* AI Evaluation Step Summary */}
                <div className="p-3 rounded-xl bg-brand-500/10 border border-brand-500/20 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-brand-300 text-[11px] font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-brand-400" />
                    <span>AI Verifier Analysis</span>
                  </div>
                  <p className="text-[11px] text-zinc-300 leading-relaxed">
                    {sub.aiEvaluation.strengths[0] || "Methodologically sound and verified steps."}
                  </p>
                </div>

                {/* Footer Link */}
                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-mono text-emerald-400 font-bold">
                    +{sub.ratingDelta} Rating Gained
                  </span>
                  <Link
                    href={`/submissions/${sub.id}`}
                    className="flex items-center gap-1 text-brand-400 hover:text-brand-300 font-medium"
                  >
                    <span>Full Breakdown</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
