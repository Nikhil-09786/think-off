"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Question, Subject, ExamCategory, Difficulty } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import { useAuth } from "@/lib/auth-context";
import { 
  ShieldCheck, 
  PlusCircle, 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  Users, 
  Eye, 
  Sparkles, 
  Trash2, 
  Check, 
  X,
  FileCheck,
  TrendingUp,
  BarChart3
} from "lucide-react";

function AdminContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialAction = searchParams.get("action");
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<"create" | "questions" | "disputes" | "stats">(
    initialAction === "new_question" ? "create" : "stats"
  );

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);

  // New Question Form state
  const [title, setTitle] = useState("");
  const [statement, setStatement] = useState("");
  const [subject, setSubject] = useState<Subject>("Mathematics");
  const [topic, setTopic] = useState("");
  const [subtopic, setSubtopic] = useState("");
  const [examCategory, setExamCategory] = useState<ExamCategory>("JEE Advanced");
  const [difficulty, setDifficulty] = useState<Difficulty>("Hard");
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(10);
  const [hints, setHints] = useState<string[]>([""]);
  const [expectedAnswer, setExpectedAnswer] = useState("");
  const [source, setSource] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdSuccess, setCreatedSuccess] = useState(false);

  // Disputed evaluations mock
  const [disputes, setDisputes] = useState([
    {
      id: "disp_1",
      submissionId: "sub_01",
      username: "rahul_s",
      questionTitle: "Non-trivial Definite Integral with Parameter Symmetry",
      studentReason: "The AI deducted 4 points for not stating continuity, but the integrand is bounded on [0, pi/2].",
      status: "pending"
    }
  ]);

  useEffect(() => {
    fetch("/api/questions")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.questions) {
          setQuestions(data.questions);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [createdSuccess]);

  const handleAddHint = () => setHints([...hints, ""]);
  const handleUpdateHint = (idx: number, val: string) => {
    const updated = [...hints];
    updated[idx] = val;
    setHints(updated);
  };
  const handleRemoveHint = (idx: number) => setHints(hints.filter((_, i) => i !== idx));

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !statement.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          statement,
          subject,
          topic: topic || "Advanced Topics",
          subtopic,
          examCategory,
          difficulty,
          timeLimitSeconds: timeLimitMinutes * 60,
          hints: hints.filter((h) => h.trim().length > 0),
          expectedAnswer,
          source: source || "Think-Off Academic Faculty",
          tags: [subject, examCategory, difficulty]
        }),
      });
      const data = await res.json();
      if (data.success) {
        setCreatedSuccess(true);
        setTitle("");
        setStatement("");
        setTopic("");
        setHints([""]);
        setExpectedAnswer("");
        setTimeout(() => setCreatedSuccess(false), 3000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResolveDispute = (id: string, action: "approved" | "rejected") => {
    setDisputes(disputes.map(d => d.id === id ? { ...d, status: action } : d));
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Academic Governance & Moderation
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Think-Off Administration
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage questions, oversee AI evaluation calibrations, review disputed submissions, and monitor platform integrity.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface-100 border border-surface-300 self-start">
          <button
            onClick={() => setActiveTab("stats")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "stats" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
            }`}
          >
            Metrics
          </button>
          <button
            onClick={() => setActiveTab("create")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "create" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
            }`}
          >
            + New Problem
          </button>
          <button
            onClick={() => setActiveTab("questions")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "questions" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
            }`}
          >
            Questions ({questions.length})
          </button>
          <button
            onClick={() => setActiveTab("disputes")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "disputes" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
            }`}
          >
            Disputes ({disputes.filter(d => d.status === "pending").length})
          </button>
        </div>
      </div>

      {/* Tab: Platform Stats */}
      {activeTab === "stats" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300">
              <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">Total Submissions</span>
              <span className="font-mono text-2xl font-extrabold text-white mt-1 block">8,420</span>
              <span className="text-[10px] text-emerald-400 font-medium">+14% this week</span>
            </div>
            <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300">
              <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">Active Competitors</span>
              <span className="font-mono text-2xl font-extrabold text-accent-cyan mt-1 block">1,840</span>
              <span className="text-[10px] text-brand-400 font-medium">Across 18 States</span>
            </div>
            <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300">
              <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">AI Evaluation Accuracy</span>
              <span className="font-mono text-2xl font-extrabold text-emerald-400 mt-1 block">99.2%</span>
              <span className="text-[10px] text-zinc-400 font-medium">99.8% with Human Review</span>
            </div>
            <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300">
              <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">Competitions Hosted</span>
              <span className="font-mono text-2xl font-extrabold text-amber-400 mt-1 block">48</span>
              <span className="text-[10px] text-zinc-400 font-medium">Next Live in 2h</span>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span>Anti-Cheating & Integrity Guardrails</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-surface-200/50 border border-surface-300">
                <p className="font-bold text-white mb-1">OCR Cross-Verification</p>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Every handwritten submission is transcribed and compared against semantic similarity bounds to prevent copy-pasted web solutions.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-surface-200/50 border border-surface-300">
                <p className="font-bold text-white mb-1">Elo Confidence Thresholds</p>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  A minimum of 5 verified timed attempts is required before a candidate receives meaningful public national percentiles.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-surface-200/50 border border-surface-300">
                <p className="font-bold text-white mb-1">Multi-Step Marking</p>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Final answer correctness without intermediate justification yields 0 step marks under the competitive rubric.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Create New Question */}
      {activeTab === "create" && (
        <form onSubmit={handleCreateQuestion} className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-surface-300">
            <div>
              <h2 className="text-lg font-bold text-white">Author Academic Competitive Problem</h2>
              <p className="text-xs text-zinc-400">Supports full KaTeX syntax, custom rubrics, and step hints</p>
            </div>
            {createdSuccess && (
              <span className="text-xs font-bold font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-xl border border-emerald-500/20 flex items-center gap-1.5 animate-bounce">
                <Check className="w-4 h-4" /> Problem Published to Discovery Feed!
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Problem Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Non-trivial Definite Integral with Parameter Symmetry"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 font-sans"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Topic / Concept</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Definite Integrals, Rotational Dynamics"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 font-sans"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Target Examination</label>
              <select
                value={examCategory}
                onChange={(e) => setExamCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                <option value="JEE Advanced">JEE Advanced</option>
                <option value="JEE Main">JEE Main</option>
                <option value="NEET">NEET</option>
                <option value="UPSC">UPSC</option>
                <option value="GATE">GATE</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Subject</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Biology">Biology</option>
                <option value="General Studies">General Studies</option>
                <option value="Computer Science">Computer Science</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="Olympiad">Olympiad</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Time Limit (Mins)</label>
              <input
                type="number"
                min={1}
                max={180}
                value={timeLimitMinutes}
                onChange={(e) => setTimeLimitMinutes(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
          </div>

          {/* Statement & KaTeX Preview */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-zinc-300">
              Problem Statement (Use LaTeX $$..$$ for display math and $..$ for inline)
            </label>
            <textarea
              rows={6}
              required
              value={statement}
              onChange={(e) => setStatement(e.target.value)}
              placeholder="State the academic question with equations..."
              className="w-full p-4 rounded-2xl bg-surface-200 border border-surface-300 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 resize-y leading-relaxed"
            />
            {statement.trim() && (
              <div className="p-4 rounded-xl bg-surface-200/50 border border-surface-300/80 text-xs text-zinc-200">
                <span className="text-[10px] font-bold text-accent-cyan uppercase block mb-1">Live Math Preview</span>
                <LatexRenderer content={statement} />
              </div>
            )}
          </div>

          {/* Expected answer & source */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Expected Canonical Answer</label>
              <input
                type="text"
                value={expectedAnswer}
                onChange={(e) => setExpectedAnswer(e.target.value)}
                placeholder="e.g. I = pi / (3 * sqrt(3))"
                className="w-full px-3.5 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Citation / Source</label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="e.g. JEE Advanced 2023 Paper 1"
                className="w-full px-3.5 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          {/* Hints list */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-zinc-300">Progressive Hints</label>
              <button
                type="button"
                onClick={handleAddHint}
                className="text-xs text-brand-400 hover:text-brand-300 font-semibold"
              >
                + Add Hint
              </button>
            </div>
            {hints.map((hint, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={hint}
                  onChange={(e) => handleUpdateHint(idx, e.target.value)}
                  placeholder={`Hint ${idx + 1}`}
                  className="flex-1 px-3 py-1.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
                />
                {hints.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveHint(idx)}
                    className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-glow transition-all"
          >
            {isSubmitting ? "Publishing Problem..." : "Publish Problem to Think-Off Discovery Feed"}
          </button>
        </form>
      )}

      {/* Tab: Questions List */}
      {activeTab === "questions" && (
        <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Repository Questions ({questions.length})</h2>
          <div className="space-y-3">
            {questions.map((q) => (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-surface-200/50 border border-surface-300/80 flex items-center justify-between gap-4 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-500/20 text-brand-400">
                      {q.examCategory}
                    </span>
                    <span className="text-zinc-400">{q.subject}</span>
                  </div>
                  <h4 className="font-bold text-white mt-1">{q.title}</h4>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 font-mono">{q.accuracy}% Accuracy</span>
                  <button
                    onClick={() => router.push(`/questions/${q.id}`)}
                    className="px-3 py-1.5 rounded-lg bg-surface-300 hover:bg-surface-400 text-white text-xs font-medium"
                  >
                    Inspect
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Disputes & Reviews */}
      {activeTab === "disputes" && (
        <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Disputed AI Evaluations</h2>
          <div className="space-y-3">
            {disputes.map((d) => (
              <div
                key={d.id}
                className="p-4 rounded-2xl bg-surface-200/60 border border-surface-300 space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{d.questionTitle}</span>
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full ${
                    d.status === "pending"
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      : "bg-emerald-500/20 text-emerald-400"
                  }`}>
                    {d.status}
                  </span>
                </div>
                <p className="text-zinc-300 bg-surface-100 p-3 rounded-xl border border-surface-300/60 leading-relaxed">
                  <strong>@{d.username}:</strong> "{d.studentReason}"
                </p>

                {d.status === "pending" && (
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      onClick={() => handleResolveDispute(d.id, "approved")}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs flex items-center gap-1 shadow-sm"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Approve Step Marks & Adjust Rating (+12)</span>
                    </button>
                    <button
                      onClick={() => handleResolveDispute(d.id, "rejected")}
                      className="px-3 py-1.5 rounded-lg bg-surface-300 hover:bg-surface-400 text-zinc-300 text-xs"
                    >
                      Affirm AI Deduction
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-zinc-500">Loading Admin Dashboard...</div>}>
      <AdminContent />
    </Suspense>
  );
}
