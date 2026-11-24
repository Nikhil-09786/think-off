"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Contest } from "@/types";
import { Award, Clock, Users, Flame, CheckCircle2, Trophy, ArrowRight, ShieldCheck, Zap } from "lucide-react";

export default function ContestsPage() {
  const [contests, setContests] = useState<Contest[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrolledMap, setEnrolledMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch("/api/contests")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.contests) {
          setContests(data.contests);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleEnroll = async (contestId: string) => {
    try {
      const res = await fetch("/api/contests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contestId }),
      });
      const data = await res.json();
      if (data.success) {
        setEnrolledMap((prev) => ({ ...prev, [contestId]: true }));
        setContests((prev) =>
          prev.map((c) => (c.id === contestId ? { ...c, participantsCount: c.participantsCount + 1 } : c))
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
          <Award className="w-4 h-4" /> Timed Academic Competitions
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
          Think-Off Competitive Contests
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Compete in synchronized, timed examinations rated using Codeforces-grade Elo mechanics.
        </p>
      </div>

      {/* Contests Grid */}
      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-16 text-zinc-500 text-xs animate-pulse">
            Loading scheduled competitive contests...
          </div>
        ) : (
          contests.map((c) => {
            const isEnrolled = !!enrolledMap[c.id];
            return (
              <div
                key={c.id}
                className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 hover:border-zinc-500/60 transition-all space-y-6 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30">
                      {c.examCategory}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      c.status === "live"
                        ? "bg-rose-500/20 text-rose-400 border-rose-500/30 animate-pulse"
                        : c.status === "upcoming"
                        ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                        : "bg-surface-200 text-zinc-400 border-surface-300"
                    }`}>
                      {c.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-zinc-400 font-medium">
                    <span className="flex items-center gap-1.5 text-amber-400">
                      <Clock className="w-4 h-4" /> {c.durationMinutes} Minutes
                    </span>
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <Users className="w-4 h-4 text-brand-400" /> {c.participantsCount} Registered
                    </span>
                  </div>
                </div>

                {/* Contest Details */}
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-white tracking-tight">{c.title}</h2>
                  <p className="text-xs text-zinc-300 leading-relaxed max-w-3xl">{c.description}</p>
                </div>

                {/* Prize and Recognition Banner */}
                <div className="p-3.5 rounded-xl bg-surface-200/50 border border-surface-300/60 flex items-center gap-3 text-xs">
                  <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-zinc-300">
                    Recognition: <strong className="text-white">{c.prizeOrBadge}</strong>
                  </span>
                </div>

                {/* Live Leaderboard Snippet if Live/Ended */}
                {c.leaderboardTop && c.leaderboardTop.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-surface-300/60">
                    <p className="text-xs font-semibold text-zinc-400">Current Arena Leaderboard Top 3:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {c.leaderboardTop.map((lead) => (
                        <div
                          key={lead.rank}
                          className="p-2.5 rounded-xl bg-surface-200/60 border border-surface-300 flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-amber-400">#{lead.rank}</span>
                            <span className="font-semibold text-white">@{lead.username}</span>
                          </div>
                          <span className="font-mono text-emerald-400 font-bold">{lead.score} pts</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Bar */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-surface-300/60">
                  <div className="text-xs text-zinc-400">
                    Subjects: <strong className="text-zinc-200">{c.subjects.join(", ")}</strong> &middot; Questions: <strong className="text-zinc-200">{c.questionsCount}</strong>
                  </div>

                  <div className="flex items-center gap-3">
                    {c.status === "live" ? (
                      <Link
                        href={`/questions/${c.questions[0] || "q_jee_math_01"}`}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-xs flex items-center gap-2 shadow-glow transition-all"
                      >
                        <Zap className="w-4 h-4" />
                        <span>ENTER LIVE TEST</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <button
                        onClick={() => handleEnroll(c.id)}
                        disabled={isEnrolled}
                        className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                          isEnrolled
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "bg-brand-500 hover:bg-brand-600 text-white shadow-glow"
                        }`}
                      >
                        {isEnrolled ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            <span>Enrolled in Contest</span>
                          </>
                        ) : (
                          <span>Register for Contest</span>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
