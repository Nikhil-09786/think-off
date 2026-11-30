"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Briefcase, 
  Users, 
  Clock, 
  Star, 
  DollarSign, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Video, 
  Check, 
  X,
  Settings,
  ShieldCheck,
  Sparkles
} from "lucide-react";

export default function TeacherDashboardPage() {
  const [incomingRequests, setIncomingRequests] = useState([
    {
      id: "req_in_1",
      studentName: "Rahul Sharma & 93 Classmates",
      college: "ECE 3rd Year Batch",
      subject: "Computer Science & DSP",
      topicCount: 5,
      topics: ["DFT Fundamentals", "Circular Convolution", "FFT Radix-2 DIT", "Linear Filtering", "DFT Properties"],
      examDate: "Tomorrow at 5:00 PM",
      offeredFee: 1800, // ₹1,800
      status: "pending"
    },
    {
      id: "req_in_2",
      studentName: "Priya Nair",
      college: "National Public School / IISc Prep",
      subject: "Mathematics",
      topicCount: 2,
      topics: ["Leibniz Rule under Integrals", "Complex Parameter Invariants"],
      examDate: "In 3 Days",
      offeredFee: 850,
      status: "pending"
    }
  ]);

  const [hourlyRate, setHourlyRate] = useState(850);
  const [groupBaseFee, setGroupBaseFee] = useState(1800);
  const [savedSettings, setSavedSettings] = useState(false);

  const handleAction = (reqId: string, status: "accepted" | "declined") => {
    setIncomingRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status } : r))
    );
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSettings(true);
    setTimeout(() => setSavedSettings(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider">
          <Briefcase className="w-4 h-4" /> Educator & Faculty Portal
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
          Faculty Teaching Dashboard
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Review customized student syllabus requests, conduct live interactive whiteboard classes, and manage your earnings.
        </p>
      </div>

      {/* Top Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300">
          <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">Total Scholars Taught</span>
          <span className="font-mono text-2xl font-extrabold text-white mt-1 block">4,850</span>
          <span className="text-[10px] text-emerald-400 font-medium">94 joining tomorrow</span>
        </div>
        <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300">
          <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">Lecture Hours</span>
          <span className="font-mono text-2xl font-extrabold text-accent-cyan mt-1 block">420 hrs</span>
          <span className="text-[10px] text-zinc-400 font-medium">Across 310 sessions</span>
        </div>
        <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300">
          <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">Student Rating</span>
          <span className="font-mono text-2xl font-extrabold text-amber-400 mt-1 block">★ 4.96</span>
          <span className="text-[10px] text-zinc-400 font-medium">342 verified reviews</span>
        </div>
        <div className="p-5 rounded-2xl bg-surface-100 border border-surface-300">
          <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">Gross Payouts (₹)</span>
          <span className="font-mono text-2xl font-extrabold text-emerald-400 mt-1 block">₹1,42,800</span>
          <span className="text-[10px] text-emerald-400 font-medium">+₹1,800 pending class</span>
        </div>
      </div>

      {/* Incoming Learning Requests */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 space-y-6 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-surface-300">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span>Incoming Customized Syllabus Requests</span>
            </h2>
            <p className="text-xs text-zinc-400">Students and batches requesting targeted classes for upcoming exams</p>
          </div>
          <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20">
            {incomingRequests.filter(r => r.status === "pending").length} Pending Requests
          </span>
        </div>

        <div className="space-y-4">
          {incomingRequests.map((req) => (
            <div
              key={req.id}
              className="p-5 rounded-2xl bg-surface-200/50 border border-surface-300 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{req.studentName}</span>
                    <span className="text-[11px] text-zinc-400 font-mono">({req.college})</span>
                  </div>
                  <p className="text-xs text-brand-300 font-semibold mt-0.5">
                    {req.subject} &middot; Exam: <strong className="text-white">{req.examDate}</strong>
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-zinc-400 uppercase font-semibold block">Payout For Class</span>
                  <span className="font-mono text-lg font-bold text-emerald-400">₹{req.offeredFee}</span>
                </div>
              </div>

              {/* Topics chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {req.topics.map((t, i) => (
                  <span key={i} className="text-[11px] px-2.5 py-0.5 rounded-lg bg-surface-100 text-zinc-200 border border-surface-300 font-medium">
                    {t}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-2 border-t border-surface-300/60 flex items-center justify-between text-xs">
                {req.status === "pending" ? (
                  <div className="flex items-center gap-2 ml-auto">
                    <button
                      onClick={() => handleAction(req.id, "accepted")}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Accept Request & Host Class</span>
                    </button>
                    <button
                      onClick={() => handleAction(req.id, "declined")}
                      className="px-3 py-2 rounded-xl bg-surface-300 hover:bg-surface-400 text-zinc-300 text-xs transition-colors"
                    >
                      Decline
                    </button>
                  </div>
                ) : (
                  <div className="ml-auto text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Class Scheduled & Enrolled!</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Classroom Launcher */}
      <div className="p-6 rounded-3xl bg-brand-500/10 border-2 border-brand-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-brand-300 text-xs font-bold uppercase tracking-wider">
            <Video className="w-4 h-4 text-brand-400 animate-pulse" />
            <span>Upcoming Scheduled Live Class</span>
          </div>
          <h3 className="text-base font-bold text-white">Digital Signal Processing — 5 Topics Minor Exam Crash Prep</h3>
          <p className="text-xs text-zinc-300">Scheduled: Tomorrow at 10:00 AM IST &bull; 94 Students Enrolled</p>
        </div>

        <Link
          href="/sessions/sess_dsp_minor/live"
          className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs flex items-center gap-2 shadow-glow transition-all shrink-0"
        >
          <Video className="w-4 h-4" />
          <span>Launch Classroom & Whiteboard</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Pricing & Availability Settings */}
      <form onSubmit={handleSaveSettings} className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 space-y-4 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-surface-300">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Settings className="w-4 h-4 text-brand-400" />
            <span>Pricing & Teaching Capacity Settings</span>
          </h3>
          {savedSettings && (
            <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1 animate-fade-in">
              <Check className="w-3.5 h-3.5" /> Settings Saved!
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">1v1 Individual Rate (₹ / Hour)</label>
            <input
              type="number"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white font-mono focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">Group Class Base Fee (₹ / 2-Hour Class)</label>
            <input
              type="number"
              value={groupBaseFee}
              onChange={(e) => setGroupBaseFee(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white font-mono focus:outline-none focus:border-brand-500"
            />
            <p className="text-[11px] text-zinc-400 mt-1">
              Automatically split across enrolled students (e.g. ₹{groupBaseFee} / 90 students = ₹{Math.ceil(groupBaseFee / 90)}/student).
            </p>
          </div>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs transition-colors shadow-glow"
        >
          Update Faculty Rates
        </button>
      </form>
    </div>
  );
}
