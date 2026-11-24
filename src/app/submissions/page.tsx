"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Submission, Subject } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import { FileText, CheckCircle2, Clock, Sparkles, ArrowRight, ShieldCheck, Filter } from "lucide-react";

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterSubject, setFilterSubject] = useState("All");

  useEffect(() => {
    fetch("/api/submissions")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.submissions) {
          setSubmissions(data.submissions);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = filterSubject === "All" 
    ? submissions 
    : submissions.filter(s => s.subject === filterSubject);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider">
            <FileText className="w-4 h-4" /> Academic Contributions Archive
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Verified Submissions & Solutions
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Every submission is an independently accessible academic contribution with multi-dimensional AI scoring
          </p>
        </div>

        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-surface-100 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500 self-start"
        >
          <option value="All">All Subjects</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Biology">Biology</option>
          <option value="General Studies">General Studies</option>
          <option value="Computer Science">Computer Science</option>
        </select>
      </div>

      {/* Submissions List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-16 text-zinc-500 text-xs animate-pulse">
            Loading academic submissions...
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-zinc-400 text-xs">
            No submissions found for this subject filter.
          </div>
        ) : (
          filtered.map((sub) => (
            <div
              key={sub.id}
              className="p-6 rounded-2xl bg-surface-100 border border-surface-300 hover:border-zinc-500/60 transition-all space-y-4"
            >
              {/* Header row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={sub.user.avatar}
                    alt={sub.user.name}
                    className="w-10 h-10 rounded-xl object-cover ring-1 ring-surface-300"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{sub.user.name}</span>
                      <span className="text-[11px] font-mono text-brand-400">@{sub.user.username}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400">
                      Overall Rating: <strong className="text-accent-cyan font-mono">{sub.user.overallRating}</strong> &middot; {sub.solutionType.toUpperCase()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                    sub.aiEvaluation.status === "verified"
                      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      : "bg-brand-500/20 text-brand-400 border-brand-500/30"
                  }`}>
                    {sub.aiEvaluation.status.replace("_", " ").toUpperCase()}
                  </span>
                  <span className="text-xs font-bold font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-xl border border-emerald-500/20">
                    +{sub.ratingDelta} Elo
                  </span>
                </div>
              </div>

              {/* Problem info */}
              <div className="p-3.5 rounded-xl bg-surface-200/50 border border-surface-300/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400">
                    {sub.examCategory} &middot; {sub.subject}
                  </span>
                  <Link href={`/questions/${sub.questionId}`} className="font-semibold text-white hover:text-brand-300 block mt-0.5">
                    {sub.questionTitle}
                  </Link>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    {Math.floor(sub.timeTakenSeconds / 60)}m {sub.timeTakenSeconds % 60}s
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {sub.aiEvaluation.overallScore}% Score
                  </span>
                </div>
              </div>

              {/* Solution Excerpt */}
              <div className="p-3.5 rounded-xl bg-surface-200/30 border border-surface-300/40 text-xs font-mono text-zinc-300 max-h-32 overflow-hidden">
                {sub.typedContent ? (
                  <LatexRenderer content={sub.typedContent.slice(0, 300) + (sub.typedContent.length > 300 ? "..." : "")} />
                ) : (
                  <p className="text-zinc-500 italic">Handwritten notebook pages attached with OCR transcription.</p>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-surface-300/60 text-xs">
                <span className="text-[11px] text-zinc-500">
                  Submitted {new Date(sub.submittedAt).toLocaleDateString()}
                </span>
                <Link
                  href={`/submissions/${sub.id}`}
                  className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs flex items-center gap-1.5 shadow-glow transition-all"
                >
                  <span>View Full AI Evaluation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
