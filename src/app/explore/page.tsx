"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Question, User, Contest } from "@/types";
import { Compass, Sparkles, Trophy, Flame, Award, ArrowRight, UserPlus, Zap } from "lucide-react";

export default function ExplorePage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [contests, setContests] = useState<Contest[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/questions?feed=Trending").then(r => r.json()),
      fetch("/api/contests").then(r => r.json()),
      fetch("/api/friends").then(r => r.json())
    ]).then(([qData, cData, fData]) => {
      if (qData.success) setQuestions(qData.questions.slice(0, 4));
      if (cData.success) setContests(cData.contests);
      if (fData.success) setUsers(fData.friends);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-10 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-accent-cyan font-bold text-xs uppercase tracking-wider">
          <Compass className="w-4 h-4" /> Global Academic Discovery
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
          Explore Trending Problems, Top Solvers & Contests
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Discover high-performance students, upcoming competitive contests, and trending mathematical theorems.
        </p>
      </div>

      {/* Live / Upcoming Contests Spotlight */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-brand-400" />
            <span>Competitive Contests Spotlight</span>
          </h2>
          <Link href="/contests" className="text-xs text-brand-400 hover:text-brand-300 font-medium">
            View All Contests &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contests.slice(0, 2).map((c) => (
            <div
              key={c.id}
              className="p-5 rounded-2xl bg-surface-100 border border-surface-300 hover:border-zinc-500/50 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30">
                    {c.examCategory}
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    c.status === "live"
                      ? "bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse"
                      : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  }`}>
                    {c.status.toUpperCase()}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white">{c.title}</h3>
                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{c.description}</p>
              </div>

              <div className="pt-2 border-t border-surface-300/60 flex items-center justify-between text-xs">
                <span className="text-zinc-400">{c.participantsCount} competitors enrolled</span>
                <Link
                  href="/contests"
                  className="px-3.5 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs shadow-glow transition-all"
                >
                  Enter Arena
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Students / Talented Scholars */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Featured Scholars & Grandmasters</span>
          </h2>
          <Link href="/leaderboards" className="text-xs text-brand-400 hover:text-brand-300 font-medium">
            National Leaderboards &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {users.map((u) => (
            <div
              key={u.id}
              className="p-5 rounded-2xl bg-surface-100 border border-surface-300 space-y-4 hover:border-zinc-500/50 transition-all flex flex-col justify-between"
            >
              <div className="flex items-start gap-3">
                <img
                  src={u.avatar}
                  alt={u.name}
                  className="w-12 h-12 rounded-xl object-cover ring-2 ring-brand-500/20"
                />
                <div className="overflow-hidden flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-white truncate">{u.name}</h3>
                    {u.verifiedIdentity && (
                      <span className="text-brand-400 text-[10px]">&#10003;</span>
                    )}
                  </div>
                  <p className="text-[11px] font-mono text-brand-400 truncate">@{u.username}</p>
                  <p className="text-[11px] text-zinc-400 truncate mt-0.5">{u.institution}</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-surface-200/60 border border-surface-300/50 grid grid-cols-2 gap-2 text-center text-xs">
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase block font-medium">Elo Rating</span>
                  <span className="font-mono font-bold text-accent-cyan text-sm">{u.overallRating}</span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase block font-medium">Accuracy</span>
                  <span className="font-mono font-bold text-emerald-400 text-sm">{u.accuracyRate}%</span>
                </div>
              </div>

              <Link
                href={`/${u.username}`}
                className="w-full py-2 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs font-semibold text-center text-zinc-200 hover:text-white transition-colors"
              >
                View Academic Profile
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Trending High-Yield Questions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-400" />
            <span>Trending Problems</span>
          </h2>
          <Link href="/questions" className="text-xs text-brand-400 hover:text-brand-300 font-medium">
            Full Question Catalog &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {questions.map((q) => (
            <div
              key={q.id}
              className="p-5 rounded-2xl bg-surface-100 border border-surface-300 hover:border-zinc-500/50 transition-all flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-500/20 text-brand-400">
                    {q.examCategory}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-medium">&middot; {q.subject}</span>
                </div>
                <Link href={`/questions/${q.id}`} className="text-sm font-bold text-white hover:text-brand-300 transition-colors block">
                  {q.title}
                </Link>
                <p className="text-xs text-zinc-400 line-clamp-2">{q.statement.replace(/\$\$[\s\S]*?\$\$/g, "[Formula]")}</p>
              </div>

              <div className="pt-2 border-t border-surface-300/60 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-medium">{q.accuracy}% accuracy</span>
                <Link
                  href={`/questions/${q.id}`}
                  className="text-xs font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1"
                >
                  <span>Solve</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
