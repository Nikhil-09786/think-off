"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Users, Users2, Search, Filter, Sparkles, Clock, Calendar, 
  ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, Share2, 
  Coins, IndianRupee, BookOpen, AlertCircle, Play, Check
} from "lucide-react";
import { Session, Subject, ExamCategory } from "@/types/sessions";

export default function GroupClassesPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  
  // Booking modal state
  const [activeBookingSession, setActiveBookingSession] = useState<Session | null>(null);
  const [bookingStep, setBookingStep] = useState<"confirm" | "success">("confirm");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    async function loadSessions() {
      try {
        const res = await fetch("/api/sessions");
        const data = await res.json();
        setSessions(data.sessions || []);
      } catch (e) {
        console.error("Failed to load sessions", e);
      } finally {
        setLoading(false);
      }
    }
    loadSessions();
  }, []);

  const filteredSessions = sessions.filter(s => {
    if (s.sessionType !== "group") return false;
    if (selectedSubject !== "All" && s.subject !== selectedSubject) return false;
    if (selectedStatus !== "All" && s.status !== selectedStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = s.title.toLowerCase().includes(q);
      const matchExam = s.courseOrExam.toLowerCase().includes(q);
      const matchTeacher = s.teacher?.name.toLowerCase().includes(q);
      const matchTopics = s.topics.some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchExam && !matchTeacher && !matchTopics) return false;
    }
    return true;
  });

  const subjects = ["All", "Computer Science", "Mathematics", "Physics", "Chemistry", "General Studies"];

  const handleJoinClass = (session: Session) => {
    setActiveBookingSession(session);
    setBookingStep("confirm");
  };

  const confirmEnrollment = async () => {
    if (!activeBookingSession) return;
    try {
      await fetch(`/api/sessions/${activeBookingSession.id}/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: "Current Student",
          paymentStatus: "paid",
          amount: activeBookingSession.pricePerStudent
        })
      });
      setBookingStep("success");
    } catch (e) {
      console.error(e);
      setBookingStep("success");
    }
  };

  const copyShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.origin + `/sessions/${activeBookingSession?.id}/live`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20">
              Cooperative Learning
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> Pool costs with classmates
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Group Classes & Cost Pooling
          </h1>
          <p className="text-muted-foreground text-sm mt-1 max-w-2xl">
            Join customized exam crash courses organized by classmates. The more students that join, the lower everyone&apos;s price drops down to as low as ₹10–₹25 per student.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/sessions/request"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium text-sm transition-colors shadow-lg shadow-violet-600/25"
          >
            <Sparkles className="w-4 h-4" />
            Create Group Class
          </Link>
          <Link
            href="/sessions/plan"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-2 hover:bg-surface-3 text-foreground font-medium text-sm transition-colors border border-border"
          >
            <Calendar className="w-4 h-4 text-violet-400" />
            AI Study Plan
          </Link>
        </div>
      </div>

      {/* Emergency Spotlight Banner */}
      <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-violet-950/40 via-surface-1 to-cyan-950/30 border border-violet-500/30 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0">
              <Clock className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  MINOR EXAM TOMORROW
                </span>
                <span className="text-xs text-muted-foreground">Digital Signal Processing</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mt-1">
                DSP Minor-1 Emergency Crash Course (DFT, FFT Radix-2 & Circular Convolution)
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Organized by ECE 3rd Year batch • 94 classmates joined • Price dropped from ₹90 to <span className="text-emerald-400 font-semibold">₹25/student</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link
              href="/sessions/sess_dsp_minor/live"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-sm transition-colors shadow-lg shadow-emerald-500/20"
            >
              <Play className="w-4 h-4 fill-black" />
              Enter Live Room (Free Trial)
            </Link>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search classes by topic, teacher, or exam..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-1 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-violet-500/50 text-sm"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          {subjects.map(s => (
            <button
              key={s}
              onClick={() => setSelectedSubject(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedSubject === s
                  ? "bg-violet-600 text-white"
                  : "bg-surface-1 text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Group Classes Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-72 rounded-2xl bg-surface-1 border border-border animate-pulse" />
          ))}
        </div>
      ) : filteredSessions.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-surface-1 border border-border">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
          <h3 className="text-base font-semibold text-foreground">No matching group classes</h3>
          <p className="text-sm text-muted-foreground mt-1 mb-4">
            Be the first to create a group class for this subject and invite your classmates!
          </p>
          <Link
            href="/sessions/request"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-medium hover:bg-violet-700"
          >
            Create Learning Request
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSessions.map(session => {
            const seatsRatio = Math.min(100, Math.round((session.currentStudentsCount / session.maxStudents) * 100));
            const isConfirmed = session.currentStudentsCount >= session.minStudentsRequired;

            return (
              <div 
                key={session.id}
                className="flex flex-col justify-between rounded-2xl bg-surface-1 border border-border hover:border-violet-500/30 transition-all p-5 hover:shadow-xl hover:shadow-violet-950/20 group"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20">
                      {session.subject}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium flex items-center gap-1 ${
                      session.status === "live"
                        ? "bg-red-500/10 text-red-400 border border-red-500/20 animate-pulse"
                        : "bg-surface-2 text-muted-foreground border border-border"
                    }`}>
                      {session.status === "live" && <span className="w-1.5 h-1.5 rounded-full bg-red-400" />}
                      {session.status === "live" ? "Live Now" : session.status}
                    </span>
                  </div>

                  {/* Title & Exam */}
                  <h3 className="text-base font-bold text-foreground group-hover:text-violet-400 transition-colors line-clamp-2">
                    {session.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                    <span>{session.courseOrExam}</span>
                    <span>•</span>
                    <span>{session.language}</span>
                  </p>

                  {/* Topics Pills */}
                  <div className="flex flex-wrap gap-1.5 my-3">
                    {session.topics.slice(0, 3).map((topic, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[11px] bg-surface-2 text-muted-foreground border border-border/60">
                        {topic}
                      </span>
                    ))}
                    {session.topics.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded text-[11px] bg-surface-2 text-muted-foreground">
                        +{session.topics.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Teacher Info */}
                  {session.teacher && (
                    <div className="flex items-center gap-2.5 py-2.5 border-y border-border/60 my-3">
                      <img
                        src={session.teacher.avatar}
                        alt={session.teacher.name}
                        className="w-8 h-8 rounded-full object-cover border border-border"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-semibold text-foreground truncate">
                            {session.teacher.name}
                          </span>
                          <span title="Verified Faculty">
                            <ShieldCheck className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {session.teacher.headline}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Cost Pooling Progress */}
                  <div className="space-y-1.5 mb-4">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Class Capacity</span>
                      <span className="font-semibold text-foreground">
                        {session.currentStudentsCount} / {session.maxStudents} Enrolled
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-2 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          seatsRatio > 80 ? "bg-amber-500" : "bg-violet-500"
                        }`}
                        style={{ width: `${seatsRatio}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-muted-foreground pt-0.5">
                      <span>Min: {session.minStudentsRequired} to confirm</span>
                      <span className={isConfirmed ? "text-emerald-400 font-medium" : "text-amber-400 font-medium"}>
                        {isConfirmed ? "✓ Minimum reached" : "Awaiting threshold"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Pricing & Actions */}
                <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-muted-foreground block uppercase font-medium">Pooled Cost</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-black text-emerald-400">₹{session.pricePerStudent}</span>
                      <span className="text-[11px] text-muted-foreground">/ student</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/sessions/${session.id}/live`}
                      className="px-3.5 py-2 rounded-xl bg-surface-2 hover:bg-surface-3 text-foreground text-xs font-medium border border-border transition-colors"
                    >
                      Preview
                    </Link>
                    <button
                      onClick={() => handleJoinClass(session)}
                      className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-md shadow-violet-600/20 transition-colors"
                    >
                      Join Class
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Booking / Join Modal */}
      {activeBookingSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-surface-1 border border-border p-6 shadow-2xl relative">
            <button
              onClick={() => setActiveBookingSession(null)}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground text-sm font-semibold"
            >
              ✕
            </button>

            {bookingStep === "confirm" ? (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20">
                    Group Class Cost Pool
                  </span>
                  <span className="text-xs text-muted-foreground">Instant Confirmation</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Confirm Seat Reservation
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {activeBookingSession.title}
                </p>

                {/* Details Breakdown */}
                <div className="my-5 p-4 rounded-xl bg-surface-2 border border-border/80 space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Educator</span>
                    <span className="font-semibold text-foreground">{activeBookingSession.teacher?.name}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Date & Schedule</span>
                    <span className="font-semibold text-foreground">{activeBookingSession.scheduledStartTime}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-semibold text-foreground">{activeBookingSession.durationMinutes} Minutes</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Classmates Enrolled</span>
                    <span className="font-semibold text-emerald-400">{activeBookingSession.currentStudentsCount} Students</span>
                  </div>
                  <div className="pt-2 border-t border-border flex justify-between text-sm">
                    <span className="font-semibold text-foreground">Your Cost Share</span>
                    <div className="text-right">
                      <span className="text-base font-bold text-emerald-400">₹{activeBookingSession.pricePerStudent}</span>
                      <span className="text-[10px] text-muted-foreground block">One-time payment</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-2 text-xs text-emerald-300 mb-5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>
                    <strong>Fair-Pricing Guarantee:</strong> If more classmates join before the session starts, excess pooled funds are automatically credited to your Think-Off account!
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveBookingSession(null)}
                    className="flex-1 py-2.5 rounded-xl bg-surface-2 hover:bg-surface-3 text-muted-foreground text-xs font-medium border border-border"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmEnrollment}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black text-xs font-bold shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-1.5"
                  >
                    <IndianRupee className="w-3.5 h-3.5" />
                    Pay ₹{activeBookingSession.pricePerStudent} & Enroll
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Enrollment Confirmed!
                </h3>
                <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
                  You are now registered for <strong>{activeBookingSession.title}</strong>. Your whiteboard access token and classroom link are active.
                </p>

                {/* Classmate Invite Link */}
                <div className="mt-5 p-3 rounded-xl bg-surface-2 border border-border text-left">
                  <span className="text-[11px] font-medium text-muted-foreground block mb-1">
                    Invite Classmates (Reduces cost for everyone):
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={typeof window !== "undefined" ? `${window.location.origin}/sessions/${activeBookingSession.id}/live` : ""}
                      className="flex-1 px-3 py-1.5 rounded-lg bg-surface-1 border border-border text-xs text-muted-foreground select-all"
                    />
                    <button
                      onClick={copyShareLink}
                      className="px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-medium flex items-center gap-1 shrink-0"
                    >
                      <Share2 className="w-3 h-3" />
                      {copiedLink ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href={`/sessions/${activeBookingSession.id}/live`}
                    className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-lg shadow-violet-600/25 flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    Enter Classroom Now
                  </Link>
                  <Link
                    href="/sessions/my-sessions"
                    className="flex-1 py-2.5 rounded-xl bg-surface-2 hover:bg-surface-3 text-foreground text-xs font-medium border border-border"
                  >
                    View in My Sessions
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
