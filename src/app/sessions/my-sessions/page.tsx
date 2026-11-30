"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Session, LearningRequest } from "@/types/sessions";
import { useAuth } from "@/lib/auth-context";
import { 
  Calendar, 
  Video, 
  Sparkles, 
  Clock, 
  Users, 
  CheckCircle2, 
  ArrowRight, 
  PlusCircle, 
  FileText,
  BookOpen
} from "lucide-react";

export default function MySessionsPage() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [requests, setRequests] = useState<LearningRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/sessions").then((r) => r.json()),
      fetch("/api/sessions/requests").then((r) => r.json()),
    ])
      .then(([sData, rData]) => {
        if (sData.success) setSessions(sData.sessions || []);
        if (rData.success) setRequests(rData.requests || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider">
            <Calendar className="w-4 h-4" /> Scholar Learning Dashboard
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            My Customized Sessions & Requests
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Track your requested syllabuses, booked group classes, live lecture rooms, and completed notes.
          </p>
        </div>

        <Link
          href="/sessions/request"
          className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs flex items-center gap-2 shadow-glow transition-all self-start"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Learning Request</span>
        </Link>
      </div>

      {/* Section 1: Active Learning Requests */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span>My Learning Requests & Matching Status</span>
        </h2>

        {requests.length === 0 ? (
          <div className="p-8 rounded-3xl bg-surface-100 border border-surface-300 text-center text-xs text-zinc-400">
            You have no active learning requests. Tell us what you need to study!
          </div>
        ) : (
          <div className="space-y-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className="p-5 rounded-2xl bg-surface-100 border border-surface-300 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-500/20 text-brand-400">
                      {req.subject}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                      {req.status.toUpperCase()} &bull; {req.potentialClassmatesCount || 94} Classmates Matched
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white">{req.courseOrExam}</h3>
                  <p className="text-xs text-zinc-400">
                    Exam Date: <strong className="text-zinc-200">{req.examDate}</strong> &middot; Available Duration: <strong className="text-zinc-200">{req.availableDurationMinutes} mins</strong>
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {req.topics.map((t, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-surface-200 text-zinc-300 border border-surface-300">
                        {t.title}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href="/sessions/sess_dsp_minor/live"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-bold text-xs flex items-center gap-1.5 shadow-glow"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Enter Matched Class</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 2: Booked & Upcoming Sessions */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Calendar className="w-4 h-4 text-emerald-400" />
          <span>Upcoming & Active Classrooms</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="p-5 rounded-3xl bg-surface-100 border border-surface-300 flex flex-col justify-between space-y-4 shadow-lg"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-500/20 text-brand-400">
                    {s.sessionType.toUpperCase()} CLASS
                  </span>
                  <span className="text-xs text-amber-400 font-mono font-semibold">
                    {s.scheduledStartTime}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white">{s.title}</h3>
                <p className="text-xs text-zinc-400">{s.teacher?.name} &middot; {s.currentStudentsCount} students enrolled</p>
              </div>

              <div className="pt-3 border-t border-surface-300 flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 font-bold">
                  {s.pricePerStudent === 0 ? "Free" : `₹${s.pricePerStudent} Paid`}
                </span>
                <Link
                  href={`/sessions/${s.id}/live`}
                  className="px-4 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs flex items-center gap-1.5 shadow-glow"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Enter Room</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
