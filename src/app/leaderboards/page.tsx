"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { LeaderboardEntry } from "@/types";
import { Trophy, Medal, Award, TrendingUp, ArrowUpRight, Filter, Users, Globe, Flag, Sparkles } from "lucide-react";

const SCOPES = ["Global", "India", "State", "Friends"];
const TIMEFRAMES = ["Weekly", "Monthly", "All-Time"];
const SUBJECTS = ["All", "Mathematics", "Physics", "Chemistry", "Biology", "General Studies", "Computer Science"];

export default function LeaderboardsPage() {
  const [leaderboards, setLeaderboards] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [scope, setScope] = useState("India");
  const [timeframe, setTimeframe] = useState("Weekly");
  const [subject, setSubject] = useState("All");

  useEffect(() => {
    setLoading(true);
    fetch(`/api/leaderboards?subject=${subject}&timeframe=${timeframe}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.leaderboards) {
          setLeaderboards(data.leaderboards);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [subject, timeframe, scope]);

  const topThree = leaderboards.slice(0, 3);
  const rest = leaderboards.slice(3);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Grandmaster": return "text-rose-400 bg-rose-500/10 border-rose-500/30";
      case "Master": return "text-amber-400 bg-amber-500/10 border-amber-500/30";
      case "Candidate Master": return "text-purple-400 bg-purple-500/10 border-purple-500/30";
      case "Expert": return "text-sky-400 bg-sky-500/10 border-sky-500/30";
      default: return "text-zinc-400 bg-zinc-500/10 border-zinc-500/30";
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
          <Trophy className="w-4 h-4" /> Academic Merit & National Rankings
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
          Competitive Leaderboards
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Rankings are calculated via Elo & Glicko-style ratings derived from verified problem-solving and timed contests.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="p-4 rounded-2xl bg-surface-100 border border-surface-300 flex flex-wrap items-center justify-between gap-4">
        {/* Scope Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface-200 border border-surface-300">
          {SCOPES.map((sc) => (
            <button
              key={sc}
              onClick={() => setScope(sc)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                scope === sc
                  ? "bg-brand-500 text-white shadow-sm"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {sc}
            </button>
          ))}
        </div>

        {/* Dropdowns for Subject and Timeframe */}
        <div className="flex items-center gap-2 text-xs">
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-surface-200 border border-surface-300 text-white focus:outline-none focus:border-brand-500"
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{s} Rankings</option>
            ))}
          </select>

          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-surface-200 border border-surface-300 text-white focus:outline-none focus:border-brand-500"
          >
            {TIMEFRAMES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      {topThree.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          {/* #2 Rank */}
          <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 flex flex-col items-center text-center space-y-3 relative order-2 md:order-1">
            <span className="w-8 h-8 rounded-full bg-zinc-400 text-black font-extrabold text-sm flex items-center justify-center">
              2
            </span>
            <img src={topThree[1].user.avatar} alt={topThree[1].user.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-zinc-400" />
            <div>
              <h3 className="text-sm font-bold text-white">{topThree[1].user.name}</h3>
              <p className="text-[11px] font-mono text-brand-400">@{topThree[1].user.username}</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">{topThree[1].user.institution}</p>
            </div>
            <div className="w-full pt-3 border-t border-surface-300/60 flex items-center justify-around text-xs">
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">Rating</span>
                <span className="font-mono font-bold text-accent-cyan text-sm">{topThree[1].overallRating}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">Accuracy</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">{topThree[1].accuracyRate}%</span>
              </div>
            </div>
          </div>

          {/* #1 Rank Grandmaster */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-amber-500/10 via-surface-100 to-surface-100 border-2 border-amber-500/40 shadow-glow-lg flex flex-col items-center text-center space-y-3 relative order-1 md:order-2 md:-mt-4">
            <div className="absolute -top-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <Trophy className="w-3 h-3" /> Rank 1 &middot; {topThree[0].tier}
            </div>
            <img src={topThree[0].user.avatar} alt={topThree[0].user.name} className="w-20 h-20 rounded-2xl object-cover ring-4 ring-amber-400 shadow-glow" />
            <div>
              <h3 className="text-base font-extrabold text-white">{topThree[0].user.name}</h3>
              <p className="text-xs font-mono text-brand-400">@{topThree[0].user.username}</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">{topThree[0].user.institution}</p>
            </div>
            <div className="w-full pt-3 border-t border-surface-300/60 flex items-center justify-around text-xs">
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">Rating</span>
                <span className="font-mono font-extrabold text-amber-400 text-base">{topThree[0].overallRating}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">Accuracy</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">{topThree[0].accuracyRate}%</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">Solved</span>
                <span className="font-mono font-bold text-white text-sm">{topThree[0].solvedCount}</span>
              </div>
            </div>
          </div>

          {/* #3 Rank */}
          <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 flex flex-col items-center text-center space-y-3 relative order-3">
            <span className="w-8 h-8 rounded-full bg-amber-700 text-white font-extrabold text-sm flex items-center justify-center">
              3
            </span>
            <img src={topThree[2].user.avatar} alt={topThree[2].user.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-amber-700" />
            <div>
              <h3 className="text-sm font-bold text-white">{topThree[2].user.name}</h3>
              <p className="text-[11px] font-mono text-brand-400">@{topThree[2].user.username}</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">{topThree[2].user.institution}</p>
            </div>
            <div className="w-full pt-3 border-t border-surface-300/60 flex items-center justify-around text-xs">
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">Rating</span>
                <span className="font-mono font-bold text-accent-cyan text-sm">{topThree[2].overallRating}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">Accuracy</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">{topThree[2].accuracyRate}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Ranking Table */}
      <div className="rounded-3xl bg-surface-100 border border-surface-300 overflow-hidden shadow-xl">
        <div className="p-4 border-b border-surface-300 flex items-center justify-between text-xs text-zinc-400 font-semibold uppercase tracking-wider">
          <span>Student Leaderboard</span>
          <span>Ratings updated live</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-surface-300 bg-surface-200/50 text-zinc-400 font-semibold uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Scholar</th>
                <th className="py-3 px-4">Tier</th>
                <th className="py-3 px-4">Rating</th>
                <th className="py-3 px-4">Solved</th>
                <th className="py-3 px-4">Accuracy</th>
                <th className="py-3 px-4 text-right">7d Delta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-300/60 text-zinc-200">
              {leaderboards.map((entry) => (
                <tr key={entry.rank} className="hover:bg-surface-200/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-zinc-400">
                    #{entry.rank}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img src={entry.user.avatar} alt={entry.user.name} className="w-8 h-8 rounded-xl object-cover ring-1 ring-surface-300" />
                      <div>
                        <Link href={`/${entry.user.username}`} className="font-bold text-white hover:text-brand-300 transition-colors">
                          {entry.user.name}
                        </Link>
                        <p className="text-[10px] text-zinc-400 font-mono">@{entry.user.username} &middot; {entry.user.state}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getTierColor(entry.tier)}`}>
                      {entry.tier}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-accent-cyan text-sm">
                    {entry.overallRating}
                  </td>
                  <td className="py-3.5 px-4 font-mono">
                    {entry.solvedCount}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-emerald-400 font-semibold">
                    {entry.accuracyRate}%
                  </td>
                  <td className="py-3.5 px-4 font-mono text-right font-bold text-emerald-400">
                    +{entry.ratingChange7d}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
