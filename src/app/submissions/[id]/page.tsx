"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Submission } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Award, 
  Scan, 
  BookOpen, 
  Layers, 
  AlertTriangle, 
  Check, 
  HelpCircle,
  ShieldCheck,
  ChevronRight,
  ExternalLink
} from "lucide-react";

export default function SubmissionDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [loading, setLoading] = useState(true);
  const [disputeOpen, setDisputeOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState("");
  const [disputeSubmitted, setDisputeSubmitted] = useState(false);

  useEffect(() => {
    fetch(`/api/submissions/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.submission) {
          setSubmission(data.submission);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleDisputeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDisputeSubmitted(true);
    setTimeout(() => {
      setDisputeOpen(false);
    }, 1500);
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center">
        <p className="text-xs text-zinc-500 animate-pulse">Loading verified academic submission report...</p>
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="text-lg font-bold text-white">Submission not found</h2>
        <Link href="/submissions" className="text-xs text-brand-400 hover:underline">
          Return to Submissions Archive
        </Link>
      </div>
    );
  }

  const evalData = submission.aiEvaluation;

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Back button */}
      <Link
        href="/submissions"
        className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Submissions</span>
      </Link>

      {/* Hero Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-surface-300">
          {/* Author info */}
          <div className="flex items-center gap-4">
            <img
              src={submission.user.avatar}
              alt={submission.user.name}
              className="w-12 h-12 rounded-2xl object-cover ring-2 ring-brand-500/30"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-white">{submission.user.name}</h2>
                <span className="text-xs font-mono text-brand-400">@{submission.user.username}</span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-surface-200 text-zinc-300 border border-surface-300">
                  {submission.solutionType}
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Submitted on {new Date(submission.submittedAt).toLocaleDateString()} &middot; Solving time: <strong className="text-white font-mono">{Math.floor(submission.timeTakenSeconds / 60)}m {submission.timeTakenSeconds % 60}s</strong>
              </p>
            </div>
          </div>

          {/* Rating Delta Badge */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-zinc-400 block tracking-wider">
                {submission.subject} Rating
              </span>
              <span className="font-mono text-lg font-extrabold text-emerald-400">
                +{submission.ratingDelta} Elo
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-sm">
              <Award className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Problem Title & Category */}
        <div className="p-4 rounded-2xl bg-surface-200/50 border border-surface-300/70 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400">
              {submission.examCategory} &middot; {submission.subject} / {submission.topic}
            </span>
            <Link
              href={`/questions/${submission.questionId}`}
              className="text-sm font-bold text-white hover:text-brand-300 transition-colors block mt-0.5"
            >
              {submission.questionTitle} &rarr;
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
              evalData.status === "verified"
                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                : "bg-brand-500/20 text-brand-400 border-brand-500/30"
            }`}>
              {evalData.status.replace("_", " ").toUpperCase()}
            </span>
          </div>
        </div>

        {/* Multi-Dimensional Scoring Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300 text-center">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block">Overall Score</span>
            <span className="font-mono text-xl font-extrabold text-brand-400 mt-1 block">
              {evalData.overallScore}%
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300 text-center">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block">Accuracy</span>
            <span className="font-mono text-lg font-bold text-emerald-400 mt-1 block">
              {evalData.accuracyScore}%
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300 text-center">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block">Reasoning</span>
            <span className="font-mono text-lg font-bold text-sky-400 mt-1 block">
              {evalData.reasoningScore}%
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300 text-center">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block">Completeness</span>
            <span className="font-mono text-lg font-bold text-indigo-400 mt-1 block">
              {evalData.completenessScore}%
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300 text-center">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block">Clarity</span>
            <span className="font-mono text-lg font-bold text-purple-400 mt-1 block">
              {evalData.clarityScore}%
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300 text-center">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block">Method Speed</span>
            <span className="font-mono text-lg font-bold text-amber-400 mt-1 block">
              {evalData.methodEfficiencyScore}%
            </span>
          </div>
        </div>
      </div>

      {/* Submitted Solution Content */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-brand-400" />
          <span>Submitted Working</span>
        </h3>

        {/* Typed solution */}
        {submission.typedContent && (
          <div className="p-5 rounded-2xl bg-surface-200/50 border border-surface-300/80 font-sans text-xs sm:text-sm text-zinc-200 leading-relaxed overflow-x-auto">
            <LatexRenderer content={submission.typedContent} />
          </div>
        )}

        {/* Handwritten pages if present */}
        {submission.handwrittenPages && submission.handwrittenPages.length > 0 && (
          <div className="space-y-3 pt-2">
            <p className="text-xs font-semibold text-zinc-300">Handwritten Notebook Pages:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {submission.handwrittenPages.map((url, i) => (
                <div key={i} className="rounded-xl border border-surface-300 overflow-hidden bg-surface-200">
                  <img src={url} alt={`Handwritten Page ${i + 1}`} className="w-full h-44 object-cover" />
                  <p className="p-2 text-[10px] font-mono text-zinc-400 text-center">Page {i + 1}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* OCR Result transcription if generated */}
        {submission.ocrResult && (
          <div className="p-4 rounded-2xl bg-surface-200/40 border border-surface-300/60 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-brand-400 flex items-center gap-1.5">
                <Scan className="w-4 h-4" /> OCR Mathematical Transcription
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                {(submission.ocrResult.confidence * 100).toFixed(1)}% OCR Confidence
              </span>
            </div>
            <p className="text-xs font-mono text-zinc-300 whitespace-pre-line leading-relaxed bg-surface-100 p-3 rounded-xl border border-surface-300/40">
              {submission.ocrResult.rawText}
            </p>
          </div>
        )}
      </div>

      {/* Step-by-Step AI Evaluation Engine Breakdown */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Step-by-Step Rigorous Verification</span>
          </h3>
          <span className="text-xs text-zinc-400">{evalData.steps.length} Steps Assessed</span>
        </div>

        <div className="space-y-4">
          {evalData.steps.map((st) => (
            <div
              key={st.stepNumber}
              className={`p-4 rounded-2xl border transition-all ${
                st.status === "correct"
                  ? "bg-emerald-500/5 border-emerald-500/20"
                  : "bg-amber-500/5 border-amber-500/20"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    st.status === "correct" ? "bg-emerald-500 text-white" : "bg-amber-500 text-black"
                  }`}>
                    {st.stepNumber}
                  </span>
                  <h4 className="text-xs font-bold text-white">{st.title}</h4>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  st.status === "correct"
                    ? "text-emerald-400 bg-emerald-500/10"
                    : "text-amber-400 bg-amber-500/10"
                }`}>
                  {st.status.replace("_", " ").toUpperCase()}
                </span>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed pl-7">{st.comment}</p>
            </div>
          ))}
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-surface-300">
          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
            <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Check className="w-4 h-4" /> What was done exceptionally well
            </h5>
            <ul className="text-xs text-zinc-300 space-y-1.5 list-disc list-inside leading-relaxed">
              {evalData.strengths.map((str, i) => (
                <li key={i}>{str}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-2">
            <h5 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> Growth Areas & Edge Conditions
            </h5>
            <ul className="text-xs text-zinc-300 space-y-1.5 list-disc list-inside leading-relaxed">
              {evalData.weaknesses.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Alternative Approach */}
        {evalData.alternativeApproach && (
          <div className="p-4 rounded-2xl bg-brand-500/10 border border-brand-500/20 space-y-1.5">
            <h5 className="text-xs font-bold text-brand-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-400" /> Canonical Alternative & Speed Optimization
            </h5>
            <p className="text-xs text-zinc-300 leading-relaxed">{evalData.alternativeApproach}</p>
          </div>
        )}

        {/* Authorized Reference Citations */}
        {evalData.suggestedResources && evalData.suggestedResources.length > 0 && (
          <div className="pt-2">
            <p className="text-xs font-semibold text-zinc-400 mb-2">Verified Reference Material:</p>
            <div className="flex flex-wrap gap-2">
              {evalData.suggestedResources.map((res, i) => (
                <div key={i} className="px-3 py-1.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-zinc-300 flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{res.title} ({res.source})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Reassessment Request Button */}
      <div className="p-4 rounded-2xl bg-surface-100 border border-surface-300 flex items-center justify-between text-xs">
        <div>
          <p className="font-semibold text-white">Disagree with step verification or marks deduction?</p>
          <p className="text-zinc-400 text-[11px]">Request human moderator review or submit alternative theorem proof.</p>
        </div>
        <button
          onClick={() => setDisputeOpen(true)}
          className="px-4 py-2 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs font-medium text-zinc-200 transition-colors"
        >
          Request Reassessment
        </button>
      </div>

      {/* Dispute Modal */}
      {disputeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-surface-100 border border-surface-300 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white">Request Academic Reassessment</h3>
            <p className="text-xs text-zinc-400">
              State the specific step or theorem you believe was incorrectly evaluated:
            </p>
            <form onSubmit={handleDisputeSubmit} className="space-y-4">
              <textarea
                rows={4}
                required
                value={disputeReason}
                onChange={(e) => setDisputeReason(e.target.value)}
                placeholder="Explain why your step derivation or algebraic formulation is correct..."
                className="w-full p-3 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 resize-none"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDisputeOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold shadow-glow"
                >
                  {disputeSubmitted ? "Review Requested!" : "Submit for Moderator Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
