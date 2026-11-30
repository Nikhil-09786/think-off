"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Session, TeacherProfile } from "@/types/sessions";
import { 
  Video, 
  Sparkles, 
  Users, 
  GraduationCap, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Search, 
  Zap, 
  ShieldCheck, 
  PlusCircle, 
  Flame,
  AlertCircle,
  Bot
} from "lucide-react";

export default function SessionsHubPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [teachers, setTeachers] = useState<TeacherProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "group" | "individual" | "ai">("all");
  const [joiningId, setJoiningId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/sessions").then((r) => r.json()),
      fetch("/api/sessions/teachers").then((r) => r.json()),
    ])
      .then(([sData, tData]) => {
        if (sData.success) setSessions(sData.sessions || []);
        if (tData.success) setTeachers(tData.teachers || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleQuickJoin = async (sessionId: string) => {
    setJoiningId(sessionId);
    try {
      const res = await fetch(`/api/sessions/${sessionId}/book`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.success) {
        setSessions((prev) =>
          prev.map((s) => (s.id === sessionId ? data.session : s))
        );
      }
    } finally {
      setJoiningId(null);
    }
  };

  const filteredSessions = sessions.filter((s) => {
    if (activeTab === "all") return true;
    return s.sessionType === activeTab;
  });

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-10 animate-fade-in">
      {/* Hero: Reversing the Traditional Coaching Model */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-surface-100 via-surface-100 to-brand-950/40 border border-surface-300 p-6 sm:p-10 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THINK-OFF SESSIONS &bull; ON-DEMAND CUSTOMIZED TEACHING</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            The student decides <span className="text-brand-400">WHAT</span> to learn, <span className="text-accent-cyan">WHEN</span> to learn, and <span className="text-accent-violet">WHO</span> teaches it.
          </h1>

          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-2xl">
            No forced semester subscriptions. Hire specialized university & competitive faculty for exact topics, create pooled group classes with 180 classmates, or learn from domain-specialized AI teachers.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/sessions/request"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-bold text-xs flex items-center gap-2 shadow-glow transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Your Learning Request</span>
            </Link>

            <Link
              href="/sessions/classes"
              className="px-4 py-2.5 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs font-semibold text-zinc-200 transition-all flex items-center gap-2"
            >
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Group Classes & Cost Pooling</span>
            </Link>

            <Link
              href="/sessions/ai"
              className="px-4 py-2.5 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs font-semibold text-zinc-200 transition-all flex items-center gap-2"
            >
              <Bot className="w-4 h-4 text-accent-cyan" />
              <span>AI Classroom</span>
            </Link>

            <Link
              href="/sessions/plan"
              className="px-4 py-2.5 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs font-semibold text-zinc-200 transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-accent-violet" />
              <span>AI Study Plan Gen</span>
            </Link>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Central Scenario Spotlight: Minor Exam Tomorrow */}
      <div className="p-6 rounded-3xl bg-amber-500/10 border-2 border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Flame className="w-4 h-4 animate-pulse" />
            <span>Emergency Examination Preparation Spotlight</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white">
            Minor Exam Tomorrow from 5 PM to 6 PM? Study the exact 5 topics with classmates.
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Instead of 180 classmates independently scrambling across YouTube, join or create a pooled 2-hour crash revision with a former IIT visiting faculty. Current price: <strong className="text-emerald-400 font-mono">₹25 / student</strong>.
          </p>
        </div>

        <Link
          href="/sessions/sess_dsp_minor/live"
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs flex items-center gap-2 shadow-lg transition-all shrink-0"
        >
          <Zap className="w-4 h-4" />
          <span>Enter Live DSP Classroom</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Sessions Filter Toolbar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Video className="w-5 h-5 text-brand-400" />
              <span>Active & Scheduled Sessions</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Live interactive classrooms with whiteboard, step derivation tools, and intelligent doubt queues
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface-100 border border-surface-300 text-xs">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeTab === "all" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              }`}
            >
              All Sessions
            </button>
            <button
              onClick={() => setActiveTab("group")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeTab === "group" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              }`}
            >
              Group Classes
            </button>
            <button
              onClick={() => setActiveTab("ai")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeTab === "ai" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              }`}
            >
              AI Tutors
            </button>
          </div>
        </div>

        {/* Sessions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {loading ? (
            <div className="col-span-2 text-center py-16 text-zinc-500 text-xs animate-pulse">
              Loading active & scheduled teaching sessions...
            </div>
          ) : (
            filteredSessions.map((s) => (
              <div
                key={s.id}
                className="p-6 rounded-3xl bg-surface-100 border border-surface-300 hover:border-zinc-500/60 transition-all flex flex-col justify-between space-y-5 shadow-xl"
              >
                <div className="space-y-3">
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30">
                        {s.subject}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-surface-200 text-zinc-300">
                        {s.sessionType.toUpperCase()}
                      </span>
                    </div>

                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      s.status === "live"
                        ? "bg-rose-500/20 text-rose-400 border-rose-500/30 animate-pulse"
                        : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                    }`}>
                      {s.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Title & Exam */}
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">{s.title}</h3>
                    <p className="text-[11px] text-brand-300 font-medium mt-0.5">{s.courseOrExam}</p>
                  </div>

                  {/* Requested Topics List */}
                  <div className="p-3 rounded-2xl bg-surface-200/50 border border-surface-300/60 space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      Syllabus Topics Covered ({s.topics.length}):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {s.topics.map((t, idx) => (
                        <span key={idx} className="text-[11px] px-2 py-0.5 rounded bg-surface-100 text-zinc-300 border border-surface-300/60 font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Teacher & Schedule */}
                  <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
                    <div className="flex items-center gap-2">
                      {s.teacher?.avatar && (
                        <img src={s.teacher.avatar} alt={s.teacher.name} className="w-6 h-6 rounded-full object-cover" />
                      )}
                      <span className="text-white font-semibold">{s.teacher?.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-zinc-300 font-medium">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{s.durationMinutes} mins &middot; {s.scheduledStartTime}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Bar & Actions */}
                <div className="pt-4 border-t border-surface-300 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-1.5 text-zinc-400">
                      <Users className="w-3.5 h-3.5 text-brand-400" />
                      <span>
                        <strong className="text-white font-mono">{s.currentStudentsCount}</strong> / {s.maxStudents} enrolled
                      </span>
                    </div>
                    <p className="text-[11px] text-emerald-400 font-mono font-bold mt-0.5">
                      {s.pricePerStudent === 0 ? "FREE SESSION" : `₹${s.pricePerStudent} / student`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/sessions/${s.id}/live`}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-bold text-xs flex items-center gap-1.5 shadow-glow transition-all"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Enter Class</span>
                    </Link>

                    {s.status === "confirmed" && (
                      <button
                        onClick={() => handleQuickJoin(s.id)}
                        disabled={joiningId === s.id}
                        className="px-3.5 py-2 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs font-semibold text-white transition-all"
                      >
                        {joiningId === s.id ? "Joining..." : "Join Pool"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Featured Teachers Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-brand-400" />
              <span>Specialized Domain Faculty</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Experienced educators ready for on-demand 1v1 or group syllabus classes
            </p>
          </div>

          <Link href="/sessions/teachers" className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1">
            <span>View All Marketplace Teachers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {teachers.map((t) => (
            <div
              key={t.id}
              className="p-5 rounded-3xl bg-surface-100 border border-surface-300 hover:border-zinc-500/60 transition-all flex flex-col justify-between space-y-4 shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-3.5">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-brand-500/20" />
                  <div className="overflow-hidden flex-1">
                    <div className="flex items-center gap-1">
                      <h3 className="text-xs font-bold text-white truncate">{t.name}</h3>
                      {t.verifiedCredentials && (
                        <span title="Verified Faculty">
                          <ShieldCheck className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-brand-300 font-medium truncate">{t.headline}</p>
                    <p className="text-[10px] text-zinc-400 truncate mt-0.5">{t.institution}</p>
                  </div>
                </div>

                {/* Rating & Rate */}
                <div className="p-3 rounded-2xl bg-surface-200/50 border border-surface-300/60 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-zinc-400 uppercase block font-medium">Rating</span>
                    <span className="font-bold text-amber-400 font-mono text-sm">★ {t.rating} ({t.totalReviewsCount})</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-400 uppercase block font-medium">Individual Rate</span>
                    <span className="font-mono font-bold text-white text-sm">₹{t.hourlyRateIndividual} / hr</span>
                  </div>
                </div>

                {/* Topics tags */}
                <div className="flex flex-wrap gap-1">
                  {t.specializedTopics.slice(0, 3).map((top, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-surface-200 text-zinc-300 font-medium">
                      {top}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/sessions/teachers/${t.id}`}
                className="w-full py-2.5 rounded-xl bg-surface-200 hover:bg-brand-500 hover:text-white border border-surface-300 text-xs font-bold text-center text-zinc-200 transition-all flex items-center justify-center gap-1.5"
              >
                <span>View Profile & Book</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
