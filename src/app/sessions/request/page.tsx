"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Subject } from "@/types";
import { ExtractedSyllabusTopic, SessionLanguage, SessionType, TeachingStyle } from "@/types/sessions";
import { 
  ArrowLeft, 
  Sparkles, 
  Upload, 
  BookOpen, 
  Clock, 
  Calendar, 
  Users, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Check, 
  Plus, 
  Trash2,
  FileText,
  Layers,
  Zap,
  HelpCircle
} from "lucide-react";

export default function CreateLearningRequestPage() {
  const router = useRouter();

  // Form State
  const [subject, setSubject] = useState<Subject>("Computer Science");
  const [courseOrExam, setCourseOrExam] = useState("Digital Signal Processing Minor Exam");
  const [examDate, setExamDate] = useState("Tomorrow at 5:00 PM");
  const [availableDurationMinutes, setAvailableDurationMinutes] = useState(120);
  const [learningObjective, setLearningObjective] = useState<TeachingStyle>("exam_crash_course");
  const [teachingMethod, setTeachingMethod] = useState<SessionType>("group");
  const [budgetPerStudent, setBudgetPerStudent] = useState(30);
  const [preferredLanguage, setPreferredLanguage] = useState<SessionLanguage>("Hinglish");
  const [additionalInstructions, setAdditionalInstructions] = useState("Focus heavily on 8-point FFT butterfly diagrams and circular convolution matrix numericals.");
  
  // Syllabus Input & Extraction State
  const [rawSyllabusText, setRawSyllabusText] = useState(`Digital Signal Processing Minor 2 Syllabus:
1. Discrete Fourier Transform (DFT) Definition and Properties
2. Circular Convolution vs Linear Convolution with Zero Padding
3. Fast Fourier Transform (FFT) Radix-2 DIT Butterfly
4. Linear filtering using DFT (Overlap-Save and Overlap-Add)
5. Frequency domain analysis of LTI systems`);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    topics: ExtractedSyllabusTopic[];
    aiRecommendation: string;
    totalEstimatedMinutes: number;
    highYieldWarning?: string;
  } | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMatchId, setSubmittedMatchId] = useState<string | null>(null);

  const handleAnalyzeSyllabus = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/sessions/syllabus-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawText: rawSyllabusText,
          subjectHint: subject,
          courseName: courseOrExam,
          availableMinutes: availableDurationMinutes,
          examDate,
        }),
      });

      const data = await res.json();
      if (data.success && data.result) {
        setAnalysisResult({
          topics: data.result.topics,
          aiRecommendation: data.result.aiRecommendation,
          totalEstimatedMinutes: data.result.totalEstimatedMinutes,
          highYieldWarning: data.result.priorityPlan?.highYieldWarning,
        });
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const toggleTopicSelected = (id: string) => {
    if (!analysisResult) return;
    setAnalysisResult({
      ...analysisResult,
      topics: analysisResult.topics.map((t) =>
        t.id === id ? { ...t, selected: !t.selected } : t
      ),
    });
  };

  const handleCreateRequest = async () => {
    setIsSubmitting(true);
    try {
      const topicsToSend = analysisResult ? analysisResult.topics.filter((t) => t.selected !== false) : [];

      const res = await fetch("/api/sessions/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          courseOrExam,
          topics: topicsToSend,
          examDate,
          availableDurationMinutes,
          preferredSessionTime: "Tomorrow Morning",
          learningObjective,
          teachingMethod,
          budgetPerStudent,
          preferredLanguage,
          additionalInstructions,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmittedMatchId("sess_dsp_minor");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <Link
          href="/sessions"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors mb-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Sessions Hub</span>
        </Link>
        <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4" /> Customized Learning Request
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
          Tell us exactly what you need to learn.
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Upload your examination syllabus. Our AI analyzes the key derivations, estimates teaching duration, and matches you with specialized teachers or classmate group sessions.
        </p>
      </div>

      {submittedMatchId ? (
        /* Matched Class Success State */
        <div className="p-8 rounded-3xl bg-surface-100 border-2 border-emerald-500/40 text-center space-y-6 shadow-2xl animate-fade-in">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-glow">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2 max-w-lg mx-auto">
            <h2 className="text-xl font-bold text-white">Learning Request Generated & Matched!</h2>
            <p className="text-xs text-zinc-300 leading-relaxed">
              We identified an existing pooled group class with <strong className="text-white">94 of your batchmates</strong> covering the exact same 5 topics for tomorrow's minor examination!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface-200/60 border border-surface-300 max-w-md mx-auto text-left text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-brand-400">Classroom Matched (98% syllabus match)</span>
              <span className="font-mono text-emerald-400 font-bold">₹25 / student</span>
            </div>
            <h4 className="font-bold text-white">DSP Minor Exam 5-Topic Crash Revision</h4>
            <p className="text-[11px] text-zinc-400">Taught by Prof. Rajesh Kulkarni &middot; Tomorrow 10:00 AM</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href={`/sessions/${submittedMatchId}/live`}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs flex items-center gap-2 shadow-glow transition-all"
            >
              <Zap className="w-4 h-4" />
              <span>Enter Live Virtual Classroom</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/sessions/my-sessions"
              className="px-5 py-3 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs font-semibold text-zinc-200 transition-colors"
            >
              View in My Sessions
            </Link>
          </div>
        </div>
      ) : (
        /* The Learning Request Configuration Form */
        <div className="space-y-8">
          {/* Section 1: Subject, Exam & Time Constraints */}
          <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-xl space-y-5">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-400" />
              <span>1. Examination & Time Constraints</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Subject Domain</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
                >
                  <option value="Computer Science">Computer Science & DSP</option>
                  <option value="Mathematics">Mathematics & Calculus</option>
                  <option value="Physics">Physics & Mechanics</option>
                  <option value="Chemistry">Chemistry & Organic</option>
                  <option value="General Studies">General Studies & Polity</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Course / Examination Title</label>
                <input
                  type="text"
                  value={courseOrExam}
                  onChange={(e) => setCourseOrExam(e.target.value)}
                  placeholder="e.g. Digital Signal Processing Minor Exam or JEE Advanced"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">When is your examination?</label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                    placeholder="e.g. Tomorrow at 5:00 PM"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Available Study Time</label>
                <div className="relative">
                  <Clock className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-500" />
                  <select
                    value={availableDurationMinutes}
                    onChange={(e) => setAvailableDurationMinutes(Number(e.target.value))}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
                  >
                    <option value={45}>45 Minutes (Single Urgent Concept)</option>
                    <option value={60}>60 Minutes (1 Hour Focused Session)</option>
                    <option value={90}>90 Minutes (Standard Topic Revision)</option>
                    <option value={120}>120 Minutes (2-Hour Complete Crash Course)</option>
                    <option value={180}>180 Minutes (3-Hour Intensive Workshop)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Syllabus Input & AI Parser */}
          <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Upload className="w-4 h-4 text-brand-400" />
                <span>2. Upload or Paste Your Exact Syllabus</span>
              </h3>
              <span className="text-[11px] text-zinc-400">PDF, image, or text supported</span>
            </div>

            <div className="space-y-2">
              <textarea
                rows={5}
                value={rawSyllabusText}
                onChange={(e) => setRawSyllabusText(e.target.value)}
                placeholder="Paste the unit topics, copy from your university PDF, or type the 5 topics you need to learn..."
                className="w-full p-4 rounded-2xl bg-surface-200 border border-surface-300 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 leading-relaxed resize-y"
              />
            </div>

            <button
              type="button"
              onClick={handleAnalyzeSyllabus}
              disabled={isAnalyzing || !rawSyllabusText.trim()}
              className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs flex items-center gap-2 shadow-glow transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isAnalyzing ? "AI Analyzing Syllabus & Estimating Time..." : "Extract & Structure Syllabus with AI"}</span>
            </button>

            {/* Extracted Syllabus Plan Display */}
            {analysisResult && (
              <div className="pt-4 border-t border-surface-300/80 space-y-4 animate-fade-in">
                {/* AI Recommendation Banner */}
                <div className="p-4 rounded-2xl bg-brand-500/10 border border-brand-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-brand-300">
                    <Zap className="w-4 h-4 text-brand-400" />
                    <span>AI Syllabus Time Optimization</span>
                  </div>
                  <p className="text-xs text-zinc-200 leading-relaxed font-sans">{analysisResult.aiRecommendation}</p>
                  {analysisResult.highYieldWarning && (
                    <p className="text-[11px] text-amber-400 font-medium">⚠️ {analysisResult.highYieldWarning}</p>
                  )}
                </div>

                {/* Parsed Topics List */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-zinc-300">
                    Select & Confirm Topics to be Taught ({analysisResult.topics.filter(t => t.selected !== false).length} selected):
                  </p>

                  <div className="space-y-2">
                    {analysisResult.topics.map((top) => {
                      const isChecked = top.selected !== false;
                      return (
                        <div
                          key={top.id}
                          className={`p-3.5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                            isChecked
                              ? "bg-surface-200/80 border-surface-300 text-white"
                              : "bg-surface-200/30 border-surface-300/40 text-zinc-500"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleTopicSelected(top.id)}
                              className="mt-1 rounded accent-brand-500 cursor-pointer"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-xs font-bold">{top.title}</h4>
                                <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full ${
                                  top.priority === "High" ? "bg-rose-500/20 text-rose-400" : "bg-zinc-500/20 text-zinc-400"
                                }`}>
                                  {top.priority} Priority
                                </span>
                              </div>
                              <p className="text-[11px] text-zinc-400 mt-0.5">{top.chapter}</p>

                              {top.keyDerivations && (
                                <div className="mt-1 flex flex-wrap gap-1">
                                  {top.keyDerivations.map((d, i) => (
                                    <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-100 text-brand-300 border border-surface-300">
                                      {d}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="font-mono text-xs font-bold text-accent-cyan">{top.estimatedMinutes} mins</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Teaching Method, Learning Objective & Budget */}
          <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-xl space-y-6">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-400" />
              <span>3. Teaching Method, Objective & Budget</span>
            </h3>

            {/* Teaching Method Cards */}
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-2">Preferred Teaching Method</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { id: "group", title: "Group Class (Pooled)", desc: "Invite classmates, split faculty cost to ₹20-₹35/student" },
                  { id: "individual", title: "1v1 Human Teacher", desc: "Private personalized session on your specific doubts" },
                  { id: "ai", title: "AI Teacher (24/7)", desc: "Adaptive interactive tutor with step checks" },
                  { id: "hybrid", title: "Human + AI Hybrid", desc: "Faculty lecture + AI assistant grouping repeated doubts" }
                ].map((m) => {
                  const isSelected = teachingMethod === m.id;
                  return (
                    <button
                      type="button"
                      key={m.id}
                      onClick={() => setTeachingMethod(m.id as any)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? "bg-brand-500/20 border-brand-500 text-white shadow-sm"
                          : "bg-surface-200 border-surface-300 text-zinc-400 hover:text-white"
                      }`}
                    >
                      <h4 className="text-xs font-bold text-white">{m.title}</h4>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-snug">{m.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Learning Objective */}
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-2">Primary Learning Objective</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: "exam_crash_course", label: "Prepare for Tomorrow's Exam" },
                  { id: "concept_from_scratch", label: "Understand from Scratch" },
                  { id: "derivations_focus", label: "Derivations & Formulas Focus" },
                  { id: "problem_solving", label: "Solve Numerical Problems" },
                  { id: "doubt_clearing", label: "Clear Specific Doubts" }
                ].map((obj) => (
                  <button
                    type="button"
                    key={obj.id}
                    onClick={() => setLearningObjective(obj.id as any)}
                    className={`p-3 rounded-xl border text-xs font-medium transition-all text-left ${
                      learningObjective === obj.id
                        ? "bg-brand-500/20 border-brand-500 text-white shadow-sm"
                        : "bg-surface-200 border-surface-300 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {obj.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Language & Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Preferred Language</label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
                >
                  <option value="Hinglish">Hinglish (Hindi + English colloquial)</option>
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Max Budget Per Student (₹)</label>
                <input
                  type="number"
                  min={10}
                  max={2000}
                  value={budgetPerStudent}
                  onChange={(e) => setBudgetPerStudent(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">Additional Instructions for Faculty</label>
              <input
                type="text"
                value={additionalInstructions}
                onChange={(e) => setAdditionalInstructions(e.target.value)}
                placeholder="e.g. Focus on butterfly diagrams, derivation steps, and previous year minor questions"
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          {/* Submit Action */}
          <button
            type="button"
            onClick={handleCreateRequest}
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-600 via-brand-500 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-glow-lg transition-all"
          >
            {isSubmitting ? (
              <span>Generating Learning Request & Matching Faculty...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Submit Learning Request & Match Classroom</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
