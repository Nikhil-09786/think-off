"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Bot, Sparkles, Brain, Clock, Play, Pause, RotateCcw, 
  CheckCircle2, ArrowRight, HelpCircle, Send, Award, 
  Lightbulb, BookOpen, Layers, Flame, Check, ShieldCheck
} from "lucide-react";
import { Subject, SessionLanguage, TeachingStyle } from "@/types/sessions";

interface TopicScheduleItem {
  id: string;
  title: string;
  allocatedMinutes: number;
  status: "pending" | "in_progress" | "completed";
  understandingScore: number; // 0 to 100
}

interface SocraticTurn {
  id: string;
  sender: "ai_teacher" | "student";
  text: string;
  latex?: string;
  comprehensionCheck?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    answeredIndex?: number;
    isCorrect?: boolean;
  };
}

export default function AIPersonalizedTeachingPage() {
  // Setup state
  const [sessionStarted, setSessionStarted] = useState(false);
  const [subject, setSubject] = useState<Subject>("Computer Science");
  const [courseName, setCourseName] = useState("Digital Signal Processing (Minor Exam)");
  const [availableMinutes, setAvailableMinutes] = useState(60);
  const [explanationStyle, setExplanationStyle] = useState<TeachingStyle>("exam_crash_course");
  const [language, setLanguage] = useState<SessionLanguage>("Hinglish");
  
  // Active lesson state
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [studentInput, setStudentInput] = useState("");
  const [understandingScore, setUnderstandingScore] = useState(88);

  const [schedule, setSchedule] = useState<TopicScheduleItem[]>([
    { id: "t1", title: "DFT Fundamentals & Twiddle Factor W_N", allocatedMinutes: 15, status: "in_progress", understandingScore: 92 },
    { id: "t2", title: "Circular Convolution vs Linear Convolution", allocatedMinutes: 20, status: "pending", understandingScore: 0 },
    { id: "t3", title: "Radix-2 Decimation in Time (DIT) FFT", allocatedMinutes: 15, status: "pending", understandingScore: 0 },
    { id: "t4", title: "Rapid Exam Derivations & Pitfalls", allocatedMinutes: 10, status: "pending", understandingScore: 0 },
  ]);

  const [dialogue, setDialogue] = useState<SocraticTurn[]>([
    {
      id: "turn_1",
      sender: "ai_teacher",
      text: "Namaste! I am your AI Personalized Professor for DSP. I've broken down your 60 minutes into 4 key exam targets. Let's begin with Topic 1: DFT Fundamentals.",
      latex: "X[k] = \\sum_{n=0}^{N-1} x[n] W_N^{kn}, \\quad W_N = e^{-j \\frac{2\\pi}{N}}"
    },
    {
      id: "turn_2",
      sender: "ai_teacher",
      text: "Notice that W_N has two fundamental properties you will be tested on: Periodicity and Symmetry. Let's do a quick comprehension check before we derive Circular Convolution:",
      comprehensionCheck: {
        question: "What is the value of the Twiddle Factor W_N^{k + N}?",
        options: [
          "W_N^k (Periodicity property)",
          "-W_N^k (Anti-symmetry property)",
          "1 (Constant unity)",
          "0 (Null point)"
        ],
        correctIndex: 0,
        explanation: "Correct! Due to the periodicity property, W_N^{k + N} = e^{-j 2π(k+N)/N} = e^{-j 2πk/N} · e^{-j 2π} = W_N^k · 1 = W_N^k."
      }
    }
  ]);

  // Timer simulation
  useEffect(() => {
    if (!sessionStarted || isPaused) return;
    const interval = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [sessionStarted, isPaused]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartSession = () => {
    setSessionStarted(true);
  };

  const handleAnswerCheck = (turnIndex: number, optionIndex: number) => {
    const updated = [...dialogue];
    const turn = updated[turnIndex];
    if (!turn.comprehensionCheck || turn.comprehensionCheck.answeredIndex !== undefined) return;

    const isCorrect = optionIndex === turn.comprehensionCheck.correctIndex;
    turn.comprehensionCheck.answeredIndex = optionIndex;
    turn.comprehensionCheck.isCorrect = isCorrect;
    setDialogue(updated);

    if (isCorrect) {
      setUnderstandingScore(prev => Math.min(100, prev + 4));
      // AI response praising and proceeding
      setTimeout(() => {
        setDialogue(prev => [
          ...prev,
          {
            id: `turn_${Date.now()}`,
            sender: "ai_teacher",
            text: "Excellent grasp! Because you understand periodicity, let's explore Circular Convolution. When multiplying two DFTs in the frequency domain, what happens in the time domain?",
            latex: "y[n] = x_1[n] \\, \\circledast \\, x_2[n] = \\sum_{m=0}^{N-1} x_1[m] \\, x_2[(n-m) \\bmod N]"
          }
        ]);
      }, 700);
    } else {
      setUnderstandingScore(prev => Math.max(50, prev - 3));
      setTimeout(() => {
        setDialogue(prev => [
          ...prev,
          {
            id: `turn_${Date.now()}`,
            sender: "ai_teacher",
            text: "Not quite. Remember that e^{-j 2π} equals 1 on the unit circle. Let me break down the unit circle rotation step-by-step for you."
          }
        ]);
      }, 700);
    }
  };

  const handleSendStudentDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentInput.trim()) return;

    const userText = studentInput.trim();
    setStudentInput("");

    setDialogue(prev => [
      ...prev,
      {
        id: `turn_${Date.now()}`,
        sender: "student",
        text: userText
      }
    ]);

    // AI Teacher answers student doubt
    setTimeout(() => {
      setDialogue(prev => [
        ...prev,
        {
          id: `turn_${Date.now() + 1}`,
          sender: "ai_teacher",
          text: `Great question regarding "${userText}". In an exam question, you can immediately verify this by checking if the sequence length satisfies N >= L + M - 1. If N is smaller, time-domain aliasing occurs!`,
          latex: "N \\ge L + M - 1 \\implies \\text{Linear Convolution} \\equiv \\text{Circular Convolution}"
        }
      ]);
    }, 1000);
  };

  const handleNextTopic = () => {
    if (currentTopicIndex < schedule.length - 1) {
      const nextIndex = currentTopicIndex + 1;
      const updated = [...schedule];
      updated[currentTopicIndex].status = "completed";
      updated[nextIndex].status = "in_progress";
      setSchedule(updated);
      setCurrentTopicIndex(nextIndex);

      setDialogue(prev => [
        ...prev,
        {
          id: `turn_${Date.now()}`,
          sender: "ai_teacher",
          text: `Moving to Topic ${nextIndex + 1}: ${updated[nextIndex].title}. Let's look at the butterfly signal flow graph.`,
          latex: "X[k] = G[k] + W_N^k H[k]"
        }
      ]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {!sessionStarted ? (
        /* Configuration Screen */
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-400 mx-auto mb-4 shadow-xl shadow-violet-950/30">
              <Brain className="w-8 h-8 text-cyan-400" />
            </div>
            <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
              AI Personalized Teaching Mode
            </h1>
            <p className="text-muted-foreground text-sm mt-2 max-w-xl mx-auto">
              Learn any topic step-by-step with an interactive AI professor. Unlike passive chatbots, your AI teacher actively leads the lesson, draws equations, checks comprehension, and adapts to your exam deadline.
            </p>
          </div>

          <div className="rounded-2xl bg-surface-1 border border-border p-6 sm:p-8 space-y-6 shadow-xl">
            {/* Subject & Course */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">
                  Academic Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value as Subject)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-2 border border-border text-foreground text-sm focus:outline-none focus:border-violet-500/50"
                >
                  <option value="Computer Science">Computer Science & Engineering</option>
                  <option value="Mathematics">Mathematics (Higher / Engineering)</option>
                  <option value="Physics">Physics & Mechanics</option>
                  <option value="Chemistry">Chemistry & Reactions</option>
                  <option value="General Studies">UPSC & General Studies</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">
                  Course or Examination
                </label>
                <input
                  type="text"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-2 border border-border text-foreground text-sm focus:outline-none focus:border-violet-500/50"
                  placeholder="e.g. University Minor Exam, GATE 2026, JEE Adv"
                />
              </div>
            </div>

            {/* Time Available */}
            <div>
              <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">
                Available Study Time Today
              </label>
              <div className="grid grid-cols-4 gap-3">
                {[30, 45, 60, 90].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setAvailableMinutes(mins)}
                    className={`py-3 rounded-xl border text-center transition-all ${
                      availableMinutes === mins
                        ? "bg-violet-600/10 border-violet-500 text-violet-300 font-bold"
                        : "bg-surface-2 border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span className="text-base block">{mins}</span>
                    <span className="text-[10px] block opacity-70">Minutes</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Teaching Pedagogy */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">
                  Explanation Style
                </label>
                <select
                  value={explanationStyle}
                  onChange={(e) => setExplanationStyle(e.target.value as TeachingStyle)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-2 border border-border text-foreground text-sm focus:outline-none focus:border-violet-500/50"
                >
                  <option value="exam_crash_course">Emergency Exam Derivations & Pitfalls</option>
                  <option value="concept_from_scratch">First Principles & Intuitive Visuals</option>
                  <option value="problem_solving">Problem Solving & Numerical Drills</option>
                  <option value="derivations_focus">Rigorous Mathematical Proofs</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2">
                  Instruction Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as SessionLanguage)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-2 border border-border text-foreground text-sm focus:outline-none focus:border-violet-500/50"
                >
                  <option value="Hinglish">Hinglish (Hindi + English)</option>
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Tamil">Tamil</option>
                  <option value="Telugu">Telugu</option>
                </select>
              </div>
            </div>

            {/* AI Capability Callout */}
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 flex items-start gap-3 text-xs text-cyan-300">
              <Bot className="w-5 h-5 shrink-0 text-cyan-400 mt-0.5" />
              <div>
                <strong>Active Pedagogy Engine:</strong> The AI will construct an optimal schedule, pace explanations by importance, and periodically test your understanding before advancing to harder theorems.
              </div>
            </div>

            <button
              onClick={handleStartSession}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700 text-white font-bold text-sm shadow-xl shadow-violet-600/25 flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-4 h-4 fill-white" />
              Generate Schedule & Launch AI Classroom
            </button>
          </div>
        </div>
      ) : (
        /* Live AI Classroom Mode */
        <div>
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-surface-1 border border-border mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-violet-500/20 border border-violet-500/30 flex items-center justify-center text-cyan-400">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-foreground">
                    Prof. Aryabhata AI (DSP Specialist)
                  </h2>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    Live Session
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {courseName} • Style: {explanationStyle.replace(/_/g, " ")} • {language}
                </p>
              </div>
            </div>

            {/* Timer & Controls */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-[10px] text-muted-foreground uppercase font-medium block">Time Elapsed</span>
                <span className="text-lg font-mono font-bold text-foreground">
                  {formatTimer(elapsedSeconds)} / {availableMinutes}:00
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="p-2 rounded-xl bg-surface-2 hover:bg-surface-3 text-muted-foreground hover:text-foreground border border-border text-xs"
                  title={isPaused ? "Resume" : "Pause"}
                >
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  <span>{understandingScore}% Comprehension</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Schedule & Progress Tracker (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl bg-surface-1 border border-border p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-violet-400" />
                    Adaptive Topic Schedule
                  </h3>
                  <span className="text-[11px] text-muted-foreground">
                    Topic {currentTopicIndex + 1} of {schedule.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {schedule.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`p-3 rounded-xl border transition-all ${
                        idx === currentTopicIndex
                          ? "bg-violet-950/20 border-violet-500/40 shadow-sm"
                          : item.status === "completed"
                          ? "bg-surface-2/60 border-border text-muted-foreground"
                          : "bg-surface-2 border-border/40 opacity-70"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-foreground flex items-center gap-1.5">
                          {item.status === "completed" && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                          {idx + 1}. {item.title}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{item.allocatedMinutes}m</span>
                      </div>
                      {idx === currentTopicIndex && (
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-violet-500/20 text-[11px]">
                          <span className="text-violet-400 font-medium">Currently in session</span>
                          <button
                            onClick={handleNextTopic}
                            className="px-2 py-0.5 rounded bg-violet-600 hover:bg-violet-700 text-white font-semibold text-[10px] flex items-center gap-1"
                          >
                            Advance <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Blackboard Snapshot */}
              <div className="rounded-2xl bg-surface-1 border border-border p-5">
                <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  Key Derivation Formula
                </h4>
                <div className="p-4 rounded-xl bg-black border border-border text-center overflow-x-auto font-mono text-xs text-cyan-300">
                  {"W_N^{kn} = \\exp\\left(-j \\frac{2\\pi k n}{N}\\right)"}
                </div>
                <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
                  Twiddle factor periodicity ensures that circular buffer indexing wraps smoothly around modulo N.
                </p>
              </div>
            </div>

            {/* Right: Socratic Teaching Stream & Comprehension Checks (8 cols) */}
            <div className="lg:col-span-8 flex flex-col h-[650px] rounded-2xl bg-surface-1 border border-border overflow-hidden">
              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {dialogue.map((turn, idx) => (
                  <div
                    key={turn.id}
                    className={`flex gap-3 ${turn.sender === "student" ? "justify-end" : "justify-start"}`}
                  >
                    {turn.sender === "ai_teacher" && (
                      <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                        turn.sender === "student"
                          ? "bg-violet-600 text-white rounded-tr-none"
                          : "bg-surface-2 border border-border text-foreground rounded-tl-none shadow-sm"
                      }`}
                    >
                      <p>{turn.text}</p>

                      {turn.latex && (
                        <div className="my-2 p-2.5 rounded-lg bg-black/50 border border-border/80 font-mono text-[11px] text-cyan-300 text-center overflow-x-auto">
                          {turn.latex}
                        </div>
                      )}

                      {/* Interactive Comprehension Check */}
                      {turn.comprehensionCheck && (
                        <div className="mt-3 pt-3 border-t border-border/60">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-2 flex items-center gap-1">
                            <HelpCircle className="w-3.5 h-3.5" /> Comprehension Check
                          </span>
                          <p className="font-semibold text-foreground mb-2">
                            {turn.comprehensionCheck.question}
                          </p>
                          <div className="space-y-1.5">
                            {turn.comprehensionCheck.options.map((opt, oIdx) => {
                              const isSelected = turn.comprehensionCheck?.answeredIndex === oIdx;
                              const isAnswered = turn.comprehensionCheck?.answeredIndex !== undefined;
                              const isCorrectOpt = oIdx === turn.comprehensionCheck?.correctIndex;

                              let btnClasses = "w-full text-left p-2 rounded-lg text-xs border transition-all ";
                              if (!isAnswered) {
                                btnClasses += "bg-surface-1 border-border hover:border-violet-500 hover:bg-violet-500/5";
                              } else if (isCorrectOpt) {
                                btnClasses += "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-medium";
                              } else if (isSelected && !isCorrectOpt) {
                                btnClasses += "bg-red-500/20 border-red-500/50 text-red-300";
                              } else {
                                btnClasses += "bg-surface-1 border-border/40 opacity-50";
                              }

                              return (
                                <button
                                  key={oIdx}
                                  onClick={() => handleAnswerCheck(idx, oIdx)}
                                  disabled={isAnswered}
                                  className={btnClasses}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {turn.comprehensionCheck.answeredIndex !== undefined && (
                            <div className="mt-2 text-[11px] text-emerald-300 bg-emerald-950/20 p-2 rounded-lg border border-emerald-500/20">
                              {turn.comprehensionCheck.explanation}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Student Doubt Input Box */}
              <div className="p-3 border-t border-border bg-surface-2">
                <form onSubmit={handleSendStudentDoubt} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={studentInput}
                    onChange={(e) => setStudentInput(e.target.value)}
                    placeholder="Ask a doubt or request another example (e.g., 'Can you clarify linear vs circular convolution?')..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-surface-1 border border-border text-foreground placeholder:text-muted-foreground text-xs focus:outline-none focus:border-violet-500/50"
                  />
                  <button
                    type="submit"
                    disabled={!studentInput.trim()}
                    className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Ask Doubt
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
