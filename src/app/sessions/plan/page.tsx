"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Calendar, Clock, Sparkles, CheckCircle2, AlertTriangle, 
  BookOpen, Brain, Check, ArrowRight, Play, Flame, BarChart3, 
  RotateCcw, ShieldCheck, HelpCircle
} from "lucide-react";
import { Subject } from "@/types/sessions";

interface TopicMastery {
  id: string;
  title: string;
  chapter: string;
  priority: "High" | "Medium" | "Low";
  status: "taught" | "practiced" | "understood" | "requires_revision";
  confidencePct: number;
}

interface ActionStep {
  timeSlot: string;
  title: string;
  type: "lecture" | "practice" | "quiz" | "revision";
  durationMinutes: number;
  description: string;
  linkText?: string;
  linkHref?: string;
}

export default function StudyPlanGeneratorPage() {
  const [examDate, setExamDate] = useState("Tomorrow at 5:00 PM");
  const [availableHours, setAvailableHours] = useState(4);
  const [subject, setSubject] = useState<Subject>("Computer Science");
  const [courseName, setCourseName] = useState("Digital Signal Processing (Minor 1)");
  const [isGenerated, setIsGenerated] = useState(true);

  const [topics, setTopics] = useState<TopicMastery[]>([
    {
      id: "top_1",
      title: "Radix-2 Decimation-in-Time (DIT) FFT",
      chapter: "Fast Transforms",
      priority: "High",
      status: "understood",
      confidencePct: 92
    },
    {
      id: "top_2",
      title: "Circular Convolution Zero-Padding (N >= L + M - 1)",
      chapter: "Convolution & Filtering",
      priority: "High",
      status: "practiced",
      confidencePct: 74
    },
    {
      id: "top_3",
      title: "Z-Transform ROC Properties & Causality Constraints",
      chapter: "Z-Transforms",
      priority: "High",
      status: "requires_revision",
      confidencePct: 45
    },
    {
      id: "top_4",
      title: "DFT Symmetry and Real-Sequence Conjugation",
      chapter: "Discrete Fourier Transform",
      priority: "Medium",
      status: "taught",
      confidencePct: 60
    },
    {
      id: "top_5",
      title: "IIR Butterworth vs Chebyshev Frequency Response",
      chapter: "Filter Design",
      priority: "Low",
      status: "requires_revision",
      confidencePct: 35
    }
  ]);

  const scheduleSteps: ActionStep[] = [
    {
      timeSlot: "05:00 PM - 06:15 PM (75 mins)",
      title: "Attend High-Yield Group Class: Circular Convolution & FFT",
      type: "lecture",
      durationMinutes: 75,
      description: "Live session with Prof. Rajesh Kulkarni covering the 2 highest-frequency exam derivations with 94 classmates.",
      linkText: "Join DSP Live Room",
      linkHref: "/sessions/sess_dsp_minor/live"
    },
    {
      timeSlot: "06:15 PM - 07:00 PM (45 mins)",
      title: "Solve 5 Think-Off Practice Problems",
      type: "practice",
      durationMinutes: 45,
      description: "Solve numerical problems on circular convolution index wrapping and bit-reversal indexing on Think-Off question feed.",
      linkText: "Solve DSP Questions",
      linkHref: "/questions"
    },
    {
      timeSlot: "07:00 PM - 07:45 PM (45 mins)",
      title: "Targeted AI Revision: Z-Transform ROC Constraints",
      type: "revision",
      durationMinutes: 45,
      description: "Your mastery score for ROC causality is currently 45%. Review the unit circle ROC convergence region with AI teacher.",
      linkText: "Launch AI Topic Review",
      linkHref: "/sessions/ai"
    },
    {
      timeSlot: "07:45 PM - 08:15 PM (30 mins)",
      title: "Rapid 10-Question Exam Readiness Mock",
      type: "quiz",
      durationMinutes: 30,
      description: "Verify that concepts marked 'taught' transition into 'understood' through active evidence-based retention testing.",
      linkText: "Take Mini Mock Test",
      linkHref: "/contests"
    }
  ];

  const getStatusBadge = (status: TopicMastery["status"]) => {
    switch (status) {
      case "understood":
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Understood (Mastered)
          </span>
        );
      case "practiced":
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
            <Check className="w-3 h-3" /> Practiced (Numericals done)
          </span>
        );
      case "taught":
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20 flex items-center gap-1">
            <BookOpen className="w-3 h-3" /> Taught (Lecture watched)
          </span>
        );
      case "requires_revision":
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Requires Revision
          </span>
        );
    }
  };

  const updateTopicStatus = (id: string, newStatus: TopicMastery["status"]) => {
    setTopics(topics.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20">
              Exam Countdown Optimizer
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Evidence-Based Learning Taxonomy
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Customized Study Plan Generator
          </h1>
          <p className="text-muted-foreground text-sm mt-1 max-w-2xl">
            Never guess what to study when time is limited. We combine high-priority syllabus analysis with your available hours to generate an actionable, hour-by-hour countdown plan.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/sessions/classes"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium text-sm transition-colors shadow-lg shadow-violet-600/25"
          >
            <BookOpen className="w-4 h-4" />
            Explore Group Classes
          </Link>
          <Link
            href="/sessions/ai"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-2 hover:bg-surface-3 text-foreground font-medium text-sm transition-colors border border-border"
          >
            <Brain className="w-4 h-4 text-cyan-400" />
            AI Classroom
          </Link>
        </div>
      </div>

      {/* Input Configuration Card */}
      <div className="p-6 rounded-2xl bg-surface-1 border border-border mb-8 shadow-sm">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-violet-400" />
          Examination Parameters
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">
              Target Course / Exam
            </label>
            <input
              type="text"
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-2 border border-border text-foreground text-xs focus:outline-none focus:border-violet-500/50"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">
              Exact Examination Date & Time
            </label>
            <input
              type="text"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-2 border border-border text-foreground text-xs focus:outline-none focus:border-violet-500/50"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">
              Total Hours You Can Study: <strong className="text-foreground">{availableHours} Hours</strong>
            </label>
            <input
              type="range"
              min="1"
              max="8"
              step="0.5"
              value={availableHours}
              onChange={(e) => setAvailableHours(Number(e.target.value))}
              className="w-full mt-2 accent-violet-500"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={() => setIsGenerated(true)}
              className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md shadow-violet-600/20 transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Re-optimize Schedule
            </button>
          </div>
        </div>
      </div>

      {/* Generated Schedule & Topics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Hour-by-Hour Execution Plan (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              Your Hour-by-Hour Countdown
            </h3>
            <span className="text-xs text-muted-foreground">
              {availableHours} Hours Total
            </span>
          </div>

          <div className="space-y-3.5">
            {scheduleSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-surface-1 border border-border hover:border-violet-500/30 transition-all shadow-sm"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono text-cyan-400 font-semibold">{step.timeSlot}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-surface-2 text-muted-foreground border border-border uppercase">
                    {step.type}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-foreground mt-1">
                  {idx + 1}. {step.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {step.description}
                </p>

                {step.linkHref && (
                  <div className="mt-3 pt-3 border-t border-border/60 flex justify-end">
                    <Link
                      href={step.linkHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300"
                    >
                      {step.linkText} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Topic Mastery Matrix (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-violet-400" />
              Topic Mastery Status
            </h3>
            <span className="text-[11px] text-muted-foreground">
              Evidence-based
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-surface-1 border border-border space-y-3 shadow-sm">
            <div className="p-3 rounded-xl bg-surface-2 border border-border/80 text-[11px] text-muted-foreground leading-relaxed">
              <strong>Pedagogical Rule:</strong> Topics are never marked &apos;Understood&apos; simply because a lecture was attended. They must be validated via numerical practice and quizzes.
            </div>

            <div className="space-y-3">
              {topics.map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-xl bg-surface-2 border border-border/60 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="text-xs font-bold text-foreground">{t.title}</h5>
                      <span className="text-[10px] text-muted-foreground">{t.chapter} • Priority: {t.priority}</span>
                    </div>
                    {getStatusBadge(t.status)}
                  </div>

                  {/* Quick Status Toggle */}
                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-border/40">
                    <span className="text-muted-foreground">Retention: <strong>{t.confidencePct}%</strong></span>
                    <div className="flex items-center gap-1 text-[10px]">
                      <button
                        onClick={() => updateTopicStatus(t.id, "taught")}
                        className={`px-1.5 py-0.5 rounded ${t.status === "taught" ? "bg-violet-600 text-white font-medium" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        Taught
                      </button>
                      <button
                        onClick={() => updateTopicStatus(t.id, "practiced")}
                        className={`px-1.5 py-0.5 rounded ${t.status === "practiced" ? "bg-cyan-600 text-white font-medium" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        Practiced
                      </button>
                      <button
                        onClick={() => updateTopicStatus(t.id, "understood")}
                        className={`px-1.5 py-0.5 rounded ${t.status === "understood" ? "bg-emerald-600 text-white font-medium" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        Understood
                      </button>
                      <button
                        onClick={() => updateTopicStatus(t.id, "requires_revision")}
                        className={`px-1.5 py-0.5 rounded ${t.status === "requires_revision" ? "bg-amber-600 text-white font-medium" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        Revise
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action for weak topics */}
            <div className="pt-2">
              <Link
                href="/sessions/ai"
                className="w-full py-2.5 rounded-xl bg-surface-2 hover:bg-surface-3 border border-border text-foreground text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Brain className="w-3.5 h-3.5 text-cyan-400" />
                Launch AI Review for 2 Weak Topics
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
