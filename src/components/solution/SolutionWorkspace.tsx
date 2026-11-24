"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Question } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import { 
  Clock, 
  Play, 
  Pause, 
  RotateCcw, 
  Upload, 
  Camera, 
  Type, 
  Sparkles, 
  Check, 
  Trash2, 
  ArrowRight,
  Eye,
  FileText,
  AlertCircle
} from "lucide-react";

interface SolutionWorkspaceProps {
  question: Question;
}

const MATH_SHORTCUTS = [
  { label: "Fraction", code: "\\frac{a}{b}" },
  { label: "Integral", code: "\\int_{0}^{\\frac{\\pi}{2}} f(x) dx" },
  { label: "Sum", code: "\\sum_{i=1}^{n} a_i" },
  { label: "Sqrt", code: "\\sqrt{x}" },
  { label: "Infinity", code: "\\infty" },
  { label: "Theta", code: "\\theta" },
  { label: "Pi", code: "\\pi" },
  { label: "Power", code: "x^{2}" },
  { label: "Limit", code: "\\lim_{x \\to \\infty}" },
];

export default function SolutionWorkspace({ question }: SolutionWorkspaceProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"typed" | "handwritten">("typed");
  const [typedContent, setTypedContent] = useState("");
  const [handwrittenPages, setHandwrittenPages] = useState<string[]>([
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80"
  ]);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStep, setSubmissionStep] = useState<string>("");

  // Timer interval
  useEffect(() => {
    let interval: any = null;
    if (timerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const insertMath = (code: string) => {
    setTypedContent((prev) => prev + (prev.endsWith(" ") ? "" : " ") + `$${code}$ `);
  };

  const handleAddHandwrittenPage = () => {
    // Simulated upload of page 2
    const mockPages = [
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
    ];
    if (handwrittenPages.length < mockPages.length) {
      setHandwrittenPages([...handwrittenPages, mockPages[handwrittenPages.length]]);
    }
  };

  const handleRemovePage = (index: number) => {
    setHandwrittenPages(handwrittenPages.filter((_, i) => i !== index));
  };

  const handleSubmitSolution = async () => {
    if (mode === "typed" && !typedContent.trim()) {
      alert("Please write your solution steps before submitting.");
      return;
    }
    if (mode === "handwritten" && handwrittenPages.length === 0) {
      alert("Please upload at least one page of your handwritten working.");
      return;
    }

    setIsSubmitting(true);
    setTimerRunning(false);

    try {
      setSubmissionStep("Executing intelligent OCR & formula extraction...");
      await new Promise(r => setTimeout(r, 600));

      setSubmissionStep("AI Multi-dimensional Evaluation in progress...");
      await new Promise(r => setTimeout(r, 600));

      setSubmissionStep("Computing Elo rating delta & recording verified submission...");

      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: question.id,
          solutionType: mode,
          typedContent: mode === "typed" ? typedContent : undefined,
          handwrittenPages: mode === "handwritten" ? handwrittenPages : undefined,
          timeTakenSeconds: timerSeconds
        })
      });

      const data = await res.json();
      if (data.success && data.submission) {
        router.push(`/submissions/${data.submission.id}`);
      } else {
        alert("Evaluation failed: " + (data.error || "Unknown error"));
        setIsSubmitting(false);
      }
    } catch (e: any) {
      alert("Submission error: " + e.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Workspace Header & Timer Bar */}
      <div className="p-4 rounded-2xl bg-surface-100 border border-surface-300 flex flex-wrap items-center justify-between gap-4">
        {/* Solution Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface-200 border border-surface-300">
          <button
            type="button"
            onClick={() => setMode("typed")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === "typed"
                ? "bg-brand-500 text-white shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span>Typed & LaTeX</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("handwritten")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === "handwritten"
                ? "bg-brand-500 text-white shadow-sm"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Handwritten Upload</span>
          </button>
        </div>

        {/* Live Timer Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-200 border border-surface-300 font-mono text-xs">
            <Clock className={`w-4 h-4 ${timerRunning ? "text-amber-400 animate-pulse" : "text-zinc-500"}`} />
            <span className="font-bold text-white text-sm">{formatTime(timerSeconds)}</span>
          </div>

          <button
            type="button"
            onClick={() => setTimerRunning(!timerRunning)}
            className="p-2 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-zinc-300"
            title={timerRunning ? "Pause timer" : "Resume timer"}
          >
            {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-emerald-400" />}
          </button>

          <button
            type="button"
            onClick={() => setTimerSeconds(0)}
            className="p-2 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-zinc-400 hover:text-white"
            title="Reset timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mode A: Typed Solution Editor */}
      {mode === "typed" && (
        <div className="space-y-4">
          {/* LaTeX equation quick insert bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-surface-100 border border-surface-300">
            <span className="text-[11px] font-semibold text-zinc-400 px-2">Math Symbols:</span>
            {MATH_SHORTCUTS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => insertMath(item.code)}
                className="px-2.5 py-1 rounded-lg bg-surface-200 hover:bg-surface-300 border border-surface-300 text-[11px] font-mono text-zinc-300 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Editor & Live Math Preview Split Screen */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left: Input Textarea */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                <span>Solution Working & Derivations (Markdown & LaTeX)</span>
                <span className="text-[10px] text-zinc-400 font-normal">Use $..$ for inline or $$..$$ for display</span>
              </label>
              <textarea
                rows={14}
                value={typedContent}
                onChange={(e) => setTypedContent(e.target.value)}
                placeholder={`Step 1: State the governing theorem or constraint...
Step 2: Transform the integrand using King's symmetry:
$$I = \\int_{0}^{\\frac{\\pi}{2}} \\frac{\\sin^2(x)}{1 + \\sin(x)\\cos(x)} dx$$
Step 3: Pair equations (1) and (2) to simplify...`}
                className="w-full p-4 rounded-2xl bg-surface-100 border border-surface-300 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 transition-all resize-y leading-relaxed"
              />
            </div>

            {/* Right: Live Rendered Output */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-accent-cyan" /> Live Mathematical Preview
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-medium">KaTeX Verified</span>
              </label>
              <div className="w-full h-[320px] p-4 rounded-2xl bg-surface-200/50 border border-surface-300/80 text-xs text-zinc-200 overflow-y-auto leading-relaxed">
                {typedContent.trim() ? (
                  <LatexRenderer content={typedContent} />
                ) : (
                  <p className="text-zinc-500 italic text-xs">
                    Your formatted mathematical derivation will render here live as you type...
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mode B: Handwritten Solution Upload */}
      {mode === "handwritten" && (
        <div className="p-6 rounded-2xl bg-surface-100 border border-surface-300 space-y-6">
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Upload className="w-4 h-4 text-brand-400" /> Multi-Page Handwritten Solution Upload
            </h4>
            <p className="text-xs text-zinc-400 mt-1">
              Snap high-contrast photos or upload scans of your scratch paper / notebook. The Think-Off OCR engine will transcribe intermediate steps and mathematical expressions.
            </p>
          </div>

          {/* Upload Dropzone */}
          <div className="p-6 border-2 border-dashed border-surface-300 rounded-2xl flex flex-col items-center justify-center space-y-3 bg-surface-200/30 hover:border-brand-500/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-brand-500/10 flex items-center justify-center text-brand-400">
              <Camera className="w-6 h-6" />
            </div>
            <div className="text-center">
              <p className="text-xs font-semibold text-white">Drag & drop notebook pages or snap with camera</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">Supports PNG, JPG, PDF up to 20MB per page</p>
            </div>
            <button
              type="button"
              onClick={handleAddHandwrittenPage}
              className="px-4 py-2 rounded-xl bg-surface-300 hover:bg-surface-400 text-xs font-semibold text-white transition-colors"
            >
              + Attach Next Page
            </button>
          </div>

          {/* Uploaded Pages Preview Carousel */}
          <div>
            <h5 className="text-xs font-semibold text-zinc-300 mb-3 flex items-center justify-between">
              <span>Attached Solution Pages ({handwrittenPages.length})</span>
              <span className="text-[11px] text-zinc-400">Rearrange before submission</span>
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {handwrittenPages.map((pageUrl, idx) => (
                <div
                  key={idx}
                  className="relative group rounded-xl border border-surface-300 overflow-hidden bg-surface-200"
                >
                  <img
                    src={pageUrl}
                    alt={`Page ${idx + 1}`}
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 left-2 bg-black/70 px-2 py-0.5 rounded text-[10px] font-mono text-white">
                    Page {idx + 1}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemovePage(idx)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-500/80 hover:bg-rose-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove page"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Submission Action Bar */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-surface-100 to-surface-200 border border-surface-300 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">Submit for AI Evaluation & Elo Rating</p>
            <p className="text-[11px] text-zinc-400">
              Evaluated on Step Precision (40%), Rigorous Reasoning (40%), and Result Accuracy (20%)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmitSolution}
          disabled={isSubmitting}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-bold text-xs flex items-center gap-2 shadow-glow-lg transition-all"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              <span>Evaluating Solution...</span>
            </span>
          ) : (
            <>
              <span>SUBMIT SOLUTION</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Submitting Loading Modal Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-surface-100 border border-surface-300 rounded-2xl p-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-500/20 border border-brand-500/40 flex items-center justify-center text-brand-400 animate-pulse">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Evaluating Academic Submission</h3>
              <p className="text-xs text-brand-400 font-mono mt-2 animate-pulse">{submissionStep}</p>
            </div>
            <div className="w-full bg-surface-300 h-1.5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-brand-500 to-accent-cyan animate-pulse w-3/4"></div>
            </div>
            <p className="text-[11px] text-zinc-400">
              Your solution is being cross-checked across mathematical rubrics and canonical proofs.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
