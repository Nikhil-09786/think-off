"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PostClassSummary } from "@/types/sessions";
import LatexRenderer from "@/components/math/LatexRenderer";
import { 
  ArrowLeft, 
  CheckCircle2, 
  FileText, 
  Clock, 
  BookOpen, 
  Sparkles, 
  Star, 
  Check, 
  ArrowRight,
  HelpCircle,
  Award
} from "lucide-react";

export default function PostClassSummaryPage() {
  const params = useParams();
  const id = params.id as string;

  const [summary, setSummary] = useState<PostClassSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  useEffect(() => {
    fetch(`/api/sessions/${id}/summary`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.summary) {
          setSummary(data.summary);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleSelectOption = (qIdx: number, opt: string) => {
    setSelectedAnswers({ ...selectedAnswers, [qIdx]: opt });
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center text-xs text-zinc-500 animate-pulse">
        Synthesizing AI lecture notes, derivations, and practice comprehension questions...
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="text-lg font-bold text-white">Post-class summary not found</h2>
        <Link href="/sessions" className="text-xs text-brand-400 hover:underline">
          Return to Sessions
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Back button */}
      <Link
        href="/sessions"
        className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Sessions Hub</span>
      </Link>

      {/* Hero Completion Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-surface-300">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                CLASS COMPLETED
              </span>
              <span className="text-xs text-zinc-400">{summary.subject}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
              {summary.sessionTitle}
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Taught by <strong className="text-white">{summary.teacherName}</strong> &middot; {summary.attendedStudentsCount} scholars attended &middot; {summary.durationMinutes} mins
            </p>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-xl border border-emerald-500/20">
              100% Syllabus Covered
            </span>
          </div>
        </div>

        {/* Topics Covered Chips */}
        <div>
          <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Topics Verified & Taught:</h3>
          <div className="flex flex-wrap gap-2">
            {summary.topicsCovered.map((top, idx) => (
              <span key={idx} className="px-3 py-1 rounded-xl bg-surface-200 text-xs text-zinc-200 border border-surface-300 font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{top}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* AI-Generated Lecture Notes & Formulas */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-surface-300">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>AI-Synthesized Lecture Notes & Key Formulas</span>
          </h3>
          <span className="text-xs font-mono text-brand-400">Exam Ready</span>
        </div>

        {/* Notes text */}
        <div className="p-5 rounded-2xl bg-surface-200/50 border border-surface-300/60 font-sans text-xs sm:text-sm text-zinc-200 leading-relaxed whitespace-pre-line">
          {summary.aiLectureNotes}
        </div>

        {/* Formulas Grid */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Crucial Examination Formulas:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {summary.importantFormulas.map((f, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-surface-200/60 border border-surface-300 space-y-2 text-xs">
                <div className="font-mono text-sm text-accent-cyan overflow-x-auto">
                  <LatexRenderer content={`$$${f.formula}$$`} />
                </div>
                <p className="text-zinc-400 leading-snug">{f.explanation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Derivations */}
        {summary.keyDerivations && summary.keyDerivations.length > 0 && (
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Important Derivations Walkthrough:</h4>
            {summary.keyDerivations.map((d, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-surface-200/60 border border-surface-300 space-y-2 text-xs">
                <p className="font-bold text-brand-300">{d.title}</p>
                <ol className="list-decimal list-inside space-y-1 text-zinc-300 font-mono">
                  {d.steps.map((st, i) => (
                    <li key={i}>{st}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Practice Comprehension Questions */}
      {summary.practiceQuestions && summary.practiceQuestions.length > 0 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-surface-300">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Verify Your Understanding (Comprehension Questions)</span>
            </h3>
            <span className="text-xs text-zinc-400">Instant validation</span>
          </div>

          <div className="space-y-6">
            {summary.practiceQuestions.map((q, idx) => {
              const selected = selectedAnswers[idx];
              const isCorrect = selected === q.correctAnswer;
              return (
                <div key={idx} className="p-5 rounded-2xl bg-surface-200/50 border border-surface-300 space-y-3 text-xs">
                  <p className="font-bold text-white text-sm">
                    {idx + 1}. {q.question}
                  </p>

                  {q.options && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectOption(idx, opt)}
                          className={`p-2.5 rounded-xl border text-xs font-mono font-medium transition-all ${
                            selected === opt
                              ? isCorrect
                                ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                                : "bg-rose-500/20 border-rose-500 text-rose-300"
                              : "bg-surface-100 border-surface-300 text-zinc-300 hover:text-white"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {selected && (
                    <div className={`p-3 rounded-xl border text-xs leading-relaxed ${
                      isCorrect ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-200" : "bg-rose-500/10 border-rose-500/20 text-rose-200"
                    }`}>
                      <p className="font-bold">{isCorrect ? "✓ Correct!" : `✗ Expected: ${q.correctAnswer}`}</p>
                      <p className="mt-0.5 text-zinc-300">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Student Feedback & Rating */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-xl space-y-5">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-400" />
          <span>Rate Faculty Instruction & Doubt Resolution</span>
        </h3>

        {feedbackSubmitted ? (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Thank you for reviewing {summary.teacherName}. Your rating helps maintain faculty quality standards.</span>
          </div>
        ) : (
          <form onSubmit={handleFeedbackSubmit} className="space-y-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setFeedbackRating(star)}
                  className="p-1 text-amber-400 hover:scale-110 transition-transform"
                >
                  <Star className={`w-6 h-6 ${star <= feedbackRating ? "fill-amber-400" : "text-zinc-600"}`} />
                </button>
              ))}
              <span className="text-xs text-zinc-400 ml-2 font-mono">{feedbackRating} / 5 Stars</span>
            </div>

            <textarea
              rows={2}
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="How clearly were the derivations and doubts explained? (Optional)..."
              className="w-full p-3 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 resize-none font-sans"
            />

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs transition-colors shadow-glow"
            >
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
