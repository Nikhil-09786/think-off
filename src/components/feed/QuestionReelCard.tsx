"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Question } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import ShareModal from "@/components/modals/ShareModal";
import ChallengeModal from "@/components/modals/ChallengeModal";
import SolutionsDrawer from "@/components/modals/SolutionsDrawer";
import { 
  Bookmark, 
  Share2, 
  Swords, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Sparkles, 
  Zap, 
  Award,
  ChevronDown,
  Eye,
  ArrowRight
} from "lucide-react";

interface QuestionReelCardProps {
  question: Question;
  isSavedInitial?: boolean;
  onNext?: () => void;
}

export default function QuestionReelCard({ question, isSavedInitial = false, onNext }: QuestionReelCardProps) {
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [showSolutionsDrawer, setShowSolutionsDrawer] = useState(false);
  const [savingLoading, setSavingLoading] = useState(false);

  const handleToggleSave = async () => {
    setSavingLoading(true);
    try {
      const res = await fetch(`/api/questions/${question.id}/save`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setIsSaved(data.isSaved);
      }
    } catch {
      setIsSaved(!isSaved);
    } finally {
      setSavingLoading(false);
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Easy": return "text-emerald-400 bg-emerald-500/10 border-emerald-500/30";
      case "Medium": return "text-amber-400 bg-amber-500/10 border-amber-500/30";
      case "Hard": return "text-rose-400 bg-rose-500/10 border-rose-500/30";
      case "Olympiad": return "text-purple-400 bg-purple-500/10 border-purple-500/30 shadow-glow";
      default: return "text-zinc-400 bg-zinc-500/10 border-zinc-500/30";
    }
  };

  return (
    <>
      <div className="reels-card w-full max-w-4xl mx-auto min-h-[calc(100vh-120px)] flex flex-col justify-center py-6 px-4">
        {/* The Card Surface */}
        <div className="relative bg-surface-100/90 border border-surface-300 rounded-3xl shadow-2xl p-6 sm:p-8 backdrop-blur-xl flex flex-col justify-between transition-all hover:border-zinc-500/50">
          
          {/* Top Contextual Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-surface-300/80">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-500/15 text-brand-400 border border-brand-500/30 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" /> {question.examCategory}
              </span>
              <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${getDifficultyColor(question.difficulty)}`}>
                {question.difficulty}
              </span>
              <span className="hidden sm:inline-block text-xs font-semibold text-zinc-400">
                &middot; {question.subject} / {question.topic}
              </span>
            </div>

            {/* Social Proof Context Banner */}
            <div className="flex items-center gap-2 text-xs text-zinc-400 bg-surface-200/80 px-3 py-1 rounded-xl border border-surface-300">
              <TrendingUp className="w-3.5 h-3.5 text-accent-cyan" />
              <span>Trending in <strong>{question.subject}</strong></span>
            </div>
          </div>

          {/* Question Title & Problem Statement */}
          <div className="py-6 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
              {question.title}
            </h2>

            <div className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans bg-surface-200/40 p-5 rounded-2xl border border-surface-300/50 max-h-[38vh] overflow-y-auto">
              <LatexRenderer content={question.statement} />
            </div>

            {/* Source Citation */}
            {question.source && (
              <p className="text-[11px] text-zinc-400 font-mono">
                Source: <span className="text-zinc-300">{question.source}</span>
              </p>
            )}
          </div>

          {/* Metrics & Solvers Bar */}
          <div className="pt-4 border-t border-surface-300/80 flex flex-wrap items-center justify-between gap-4">
            {/* Quick stats pills */}
            <div className="flex items-center gap-4 text-xs text-zinc-400 font-medium">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Benchmark: <strong className="text-white">{Math.floor(question.timeLimitSeconds / 60)}m</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Accuracy: <strong className="text-emerald-400">{question.accuracy}%</strong></span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5">
                <Award className="w-4 h-4 text-brand-400" />
                <span>Submissions: <strong className="text-white">{question.submissionsCount}</strong></span>
              </div>
            </div>

            {/* Top Solvers Avatars */}
            {question.topSolvers && question.topSolvers.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-zinc-400">Top solvers:</span>
                <div className="flex -space-x-2">
                  {question.topSolvers.map((s, idx) => (
                    <img
                      key={idx}
                      src={s.avatar}
                      alt={s.username}
                      title={`@${s.username} (${s.timeTaken})`}
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-100"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="mt-6 pt-5 border-t border-surface-300 flex flex-wrap items-center justify-between gap-3">
            {/* Left: Quick Utility Actions */}
            <div className="flex items-center gap-2">
              {/* Bookmark */}
              <button
                onClick={handleToggleSave}
                disabled={savingLoading}
                title="Save question"
                className={`p-2.5 rounded-xl border text-xs transition-all flex items-center gap-1.5 ${
                  isSaved
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                    : "bg-surface-200 border-surface-300 text-zinc-400 hover:text-white hover:bg-surface-300"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? "fill-amber-400" : ""}`} />
                <span className="hidden sm:inline">{isSaved ? "Saved" : "Save"}</span>
              </button>

              {/* View Solutions */}
              <button
                onClick={() => setShowSolutionsDrawer(true)}
                className="px-3 py-2.5 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs text-zinc-300 hover:text-white font-medium flex items-center gap-1.5 transition-all"
              >
                <Eye className="w-4 h-4 text-accent-cyan" />
                <span>Solutions ({question.submissionsCount})</span>
              </button>

              {/* Challenge Friend */}
              <button
                onClick={() => setShowChallengeModal(true)}
                className="px-3 py-2.5 rounded-xl bg-surface-200 hover:bg-rose-500/20 border border-surface-300 hover:border-rose-500/40 text-xs text-zinc-300 hover:text-rose-300 font-medium flex items-center gap-1.5 transition-all"
              >
                <Swords className="w-4 h-4 text-rose-400" />
                <span className="hidden sm:inline">Challenge</span>
              </button>

              {/* Discuss */}
              <Link
                href={`/questions/${question.id}#discussions`}
                className="p-2.5 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs text-zinc-400 hover:text-white transition-all"
                title="Discuss problem"
              >
                <MessageSquare className="w-4 h-4" />
              </Link>

              {/* Share */}
              <button
                onClick={() => setShowShareModal(true)}
                className="p-2.5 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs text-zinc-400 hover:text-white transition-all"
                title="Share question"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Primary SOLVE Button */}
            <div className="flex items-center gap-2">
              <Link
                href={`/questions/${question.id}`}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-bold text-xs flex items-center gap-2 shadow-glow hover:shadow-glow-lg transition-all"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                <span>SOLVE PROBLEM</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Next Indicator */}
        {onNext && (
          <div className="text-center mt-3">
            <button
              onClick={onNext}
              className="text-[11px] text-zinc-500 hover:text-zinc-300 transition-colors inline-flex items-center gap-1"
            >
              <span>Scroll to next problem</span>
              <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
            </button>
          </div>
        )}
      </div>

      {/* Modals */}
      <ShareModal
        question={question}
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
      />
      <ChallengeModal
        question={question}
        isOpen={showChallengeModal}
        onClose={() => setShowChallengeModal(false)}
      />
      <SolutionsDrawer
        question={question}
        isOpen={showSolutionsDrawer}
        onClose={() => setShowSolutionsDrawer(false)}
      />
    </>
  );
}
