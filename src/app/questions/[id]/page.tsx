"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Question } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import SolutionWorkspace from "@/components/solution/SolutionWorkspace";
import DiscussionsSection from "@/components/solution/DiscussionsSection";
import ShareModal from "@/components/modals/ShareModal";
import ChallengeModal from "@/components/modals/ChallengeModal";
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle2, 
  HelpCircle, 
  Sparkles, 
  Share2, 
  Swords, 
  Bookmark, 
  ChevronDown, 
  Eye, 
  FileCheck
} from "lucide-react";

export default function QuestionDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [question, setQuestion] = useState<Question | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const [showShare, setShowShare] = useState(false);
  const [showChallenge, setShowChallenge] = useState(false);

  useEffect(() => {
    fetch(`/api/questions/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.question) {
          setQuestion(data.question);
          setIsSaved(data.isSaved || false);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const toggleHint = (idx: number) => {
    if (revealedHints.includes(idx)) {
      setRevealedHints(revealedHints.filter((h) => h !== idx));
    } else {
      setRevealedHints([...revealedHints, idx]);
    }
  };

  const handleToggleSave = async () => {
    try {
      const res = await fetch(`/api/questions/${id}/save`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setIsSaved(data.isSaved);
      }
    } catch {
      setIsSaved(!isSaved);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center">
        <p className="text-xs text-zinc-500 animate-pulse">Loading problem statement and rubrics...</p>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="text-lg font-bold text-white">Question not found</h2>
        <Link href="/explore" className="text-xs text-brand-400 hover:underline">
          Return to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Feed</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleSave}
            className={`p-2 rounded-xl border text-xs transition-all flex items-center gap-1.5 ${
              isSaved
                ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                : "bg-surface-100 border-surface-300 text-zinc-400 hover:text-white"
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? "fill-amber-400" : ""}`} />
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>

          <button
            onClick={() => setShowChallenge(true)}
            className="px-3 py-2 rounded-xl bg-surface-100 hover:bg-rose-500/20 border border-surface-300 hover:border-rose-500/40 text-xs text-zinc-300 hover:text-rose-300 font-medium flex items-center gap-1.5 transition-all"
          >
            <Swords className="w-4 h-4 text-rose-400" />
            <span>Challenge</span>
          </button>

          <button
            onClick={() => setShowShare(true)}
            className="p-2 rounded-xl bg-surface-100 border border-surface-300 text-zinc-400 hover:text-white"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Problem Header & Statement Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-xl space-y-6">
        {/* Meta badges */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30">
            {question.examCategory}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-surface-200 text-zinc-300 border border-surface-300">
            {question.subject} &middot; {question.topic}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/30">
            {question.difficulty}
          </span>
          <div className="ml-auto flex items-center gap-4 text-xs text-zinc-400 font-medium">
            <span className="flex items-center gap-1 text-amber-400">
              <Clock className="w-3.5 h-3.5" /> {Math.floor(question.timeLimitSeconds / 60)} min limit
            </span>
            <span className="flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> {question.accuracy}% accuracy
            </span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {question.title}
        </h1>

        {/* Problem Statement Body */}
        <div className="p-6 rounded-2xl bg-surface-200/50 border border-surface-300/80 text-sm sm:text-base text-zinc-200 leading-relaxed font-sans">
          <LatexRenderer content={question.statement} />
        </div>

        {/* Author & Source Footnote */}
        <div className="flex flex-wrap items-center justify-between text-xs text-zinc-400 pt-2 border-t border-surface-300/60">
          <div className="flex items-center gap-2">
            <span>Posted by:</span>
            <img src={question.author.avatar} alt={question.author.name} className="w-5 h-5 rounded-full object-cover" />
            <span className="font-semibold text-white">{question.author.name}</span>
            <span className="font-mono text-brand-400">@{question.author.username}</span>
          </div>
          {question.source && (
            <p className="font-mono text-[11px]">Source: {question.source}</p>
          )}
        </div>
      </div>

      {/* Hints & Rubrics Accordion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Progressive Hints */}
        <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300 space-y-3">
          <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>Progressive Hints ({question.hints.length})</span>
          </h4>
          <div className="space-y-2">
            {question.hints.map((hint, idx) => {
              const isRevealed = revealedHints.includes(idx);
              return (
                <div key={idx} className="rounded-xl border border-surface-300 overflow-hidden bg-surface-200/50">
                  <button
                    type="button"
                    onClick={() => toggleHint(idx)}
                    className="w-full px-3.5 py-2.5 text-xs font-medium text-left flex items-center justify-between text-zinc-300 hover:text-white"
                  >
                    <span>Hint {idx + 1}</span>
                    <span className="text-[11px] text-brand-400">
                      {isRevealed ? "Hide" : "Reveal Hint"}
                    </span>
                  </button>
                  {isRevealed && (
                    <div className="p-3.5 text-xs text-zinc-300 border-t border-surface-300 bg-surface-100 leading-relaxed">
                      <LatexRenderer content={hint} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Evaluation Rubrics */}
        <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300 space-y-3">
          <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-emerald-400" />
            <span>AI Evaluation Rubric</span>
          </h4>
          <div className="space-y-2">
            {question.rubric.map((r, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-surface-200/50 border border-surface-300/80 text-xs">
                <div className="flex items-center justify-between font-semibold text-white mb-1">
                  <span>{r.criterion}</span>
                  <span className="font-mono text-emerald-400">{r.weight}% Weight</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">{r.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dedicated Solution Workspace */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-400" />
            <span>Dedicated Solution Workspace</span>
          </h3>
          <span className="text-xs text-zinc-400">Type or upload your work</span>
        </div>
        <SolutionWorkspace question={question} />
      </div>

      {/* Discussion & Community Section */}
      <DiscussionsSection questionId={question.id} />

      {/* Modals */}
      <ShareModal question={question} isOpen={showShare} onClose={() => setShowShare(false)} />
      <ChallengeModal question={question} isOpen={showChallenge} onClose={() => setShowChallenge(false)} />
    </div>
  );
}
