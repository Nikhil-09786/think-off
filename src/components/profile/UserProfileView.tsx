"use client";

import React from "react";
import Link from "next/link";
import { User, Submission } from "@/types";
import { 
  Trophy, 
  Flame, 
  Clock, 
  CheckCircle2, 
  Award, 
  MapPin, 
  GraduationCap, 
  BookOpen, 
  TrendingUp, 
  Sparkles, 
  ExternalLink,
  ShieldCheck,
  Edit3
} from "lucide-react";

interface UserProfileViewProps {
  user: User;
  submissions?: Submission[];
  isOwner?: boolean;
  onEditProfile?: () => void;
}

export default function UserProfileView({ user, submissions = [], isOwner = false, onEditProfile }: UserProfileViewProps) {
  const ratingKeys = Object.keys(user.ratings);

  // SVG rating progression points
  const points = [
    { label: "Aug", val: 1750 },
    { label: "Sep", val: 1780 },
    { label: "Oct", val: 1815 },
    { label: "Nov 1", val: 1870 },
    { label: "Nov 24", val: user.overallRating },
  ];
  const minVal = 1700;
  const maxVal = 2000;
  const svgWidth = 600;
  const svgHeight = 160;

  const getCoordinates = (index: number, val: number) => {
    const x = (index / (points.length - 1)) * (svgWidth - 60) + 30;
    const y = svgHeight - 30 - ((val - minVal) / (maxVal - minVal)) * (svgHeight - 60);
    return { x, y };
  };

  const pathD = points.reduce((acc, p, idx) => {
    const { x, y } = getCoordinates(idx, p.val);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, "");

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Profile Hero Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-surface-300">
          <div className="flex items-start sm:items-center gap-5">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-brand-500/30 shadow-glow"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">{user.name}</h1>
                {user.verifiedIdentity && (
                  <span className="p-1 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30" title="Verified Scholar">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                )}
              </div>
              <p className="text-xs font-mono text-brand-400 font-medium">@{user.username}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 pt-1">
                {user.institution && (
                  <span className="flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-zinc-400" /> {user.institution}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" /> {user.state}, {user.country}
                </span>
              </div>
            </div>
          </div>

          {isOwner && onEditProfile && (
            <button
              onClick={onEditProfile}
              className="px-4 py-2 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs font-semibold text-white flex items-center gap-2 transition-colors self-start sm:self-auto"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Academic Profile</span>
            </button>
          )}
        </div>

        {/* Bio */}
        {user.bio && (
          <p className="text-xs text-zinc-300 leading-relaxed font-sans">{user.bio}</p>
        )}

        {/* National Ranks Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 rounded-xl bg-surface-200/50 border border-surface-300/60">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">Overall Rating</span>
            <span className="font-mono text-xl font-extrabold text-accent-cyan mt-0.5 block">{user.overallRating}</span>
          </div>
          <div className="p-3 rounded-xl bg-surface-200/50 border border-surface-300/60">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">Global Rank</span>
            <span className="font-mono text-xl font-bold text-white mt-0.5 block">#{user.globalRank}</span>
          </div>
          <div className="p-3 rounded-xl bg-surface-200/50 border border-surface-300/60">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">India Rank</span>
            <span className="font-mono text-xl font-bold text-amber-400 mt-0.5 block">#{user.countryRank}</span>
          </div>
          <div className="p-3 rounded-xl bg-surface-200/50 border border-surface-300/60">
            <span className="text-[10px] font-bold uppercase text-zinc-400 block tracking-wider">{user.examCategory} Rank</span>
            <span className="font-mono text-xl font-bold text-emerald-400 mt-0.5 block">#{user.examRank}</span>
          </div>
        </div>
      </div>

      {/* Subject-Specific Ratings Grid */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Trophy className="w-4 h-4 text-brand-400" />
          <span>Subject-Specific Elo Ratings</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ratingKeys.map((subjKey) => {
            const sub = user.ratings[subjKey];
            return (
              <div
                key={subjKey}
                className="p-5 rounded-2xl bg-surface-100 border border-surface-300 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{sub.subject}</h4>
                  <span className="text-[10px] font-mono text-zinc-400">Peak {sub.highestRating}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-extrabold text-white">{sub.rating}</span>
                  <span className="text-xs text-brand-400 font-semibold">Rank #{sub.rank}</span>
                </div>
                <div className="w-full bg-surface-300 h-1 rounded-full overflow-hidden">
                  <div
                    className="bg-brand-500 h-full"
                    style={{ width: `${Math.min((sub.rating / 2400) * 100, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Academic Performance Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Core Metrics */}
        <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 space-y-4">
          <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Problem-Solving Consistency</span>
          </h3>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300">
              <span className="text-zinc-400 block text-[11px]">Accuracy Rate</span>
              <span className="font-mono font-bold text-emerald-400 text-lg mt-0.5 block">{user.accuracyRate}%</span>
            </div>
            <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300">
              <span className="text-zinc-400 block text-[11px]">Verified Solutions</span>
              <span className="font-mono font-bold text-white text-lg mt-0.5 block">{user.correctSubmissions} / {user.totalSubmissions}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300">
              <span className="text-zinc-400 block text-[11px]">Active Streak</span>
              <span className="font-mono font-bold text-amber-400 text-lg mt-0.5 block">🔥 {user.streakDays} Days</span>
            </div>
            <div className="p-3.5 rounded-xl bg-surface-200/60 border border-surface-300">
              <span className="text-zinc-400 block text-[11px]">Avg Solving Time</span>
              <span className="font-mono font-bold text-zinc-200 text-lg mt-0.5 block">
                {Math.floor(user.avgSolvingTimeSeconds / 60)}m {user.avgSolvingTimeSeconds % 60}s
              </span>
            </div>
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 space-y-4">
          <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Diagnostic Topic Profiling</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <p className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider mb-1.5">Strongest Domains</p>
              <div className="flex flex-wrap gap-1.5">
                {user.strongTopics.map((top) => (
                  <span key={top} className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-medium">
                    {top}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider mb-1.5">AI-Recommended Focus Areas</p>
              <div className="flex flex-wrap gap-1.5">
                {user.weakTopics.map((top) => (
                  <span key={top} className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-medium">
                    {top}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Progression Graph (SVG) */}
      <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-brand-400" />
            <span>Rating Progression History</span>
          </h3>
          <span className="text-[11px] font-mono text-emerald-400 font-bold">+145 Elo Past 30 Days</span>
        </div>

        <div className="w-full overflow-x-auto pt-2">
          <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-44 overflow-visible">
            {/* Grid lines */}
            <line x1="30" y1="30" x2={svgWidth - 30} y2="30" stroke="#1f2338" strokeDasharray="4 4" />
            <line x1="30" y1={svgHeight - 30} x2={svgWidth - 30} y2={svgHeight - 30} stroke="#1f2338" strokeDasharray="4 4" />

            {/* Gradient Line */}
            <path d={pathD} fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

            {/* Points and Labels */}
            {points.map((p, idx) => {
              const { x, y } = getCoordinates(idx, p.val);
              return (
                <g key={idx}>
                  <circle cx={x} cy={y} r="4" fill="#6366f1" stroke="#ffffff" strokeWidth="2" />
                  <text x={x} y={y - 12} textAnchor="middle" fill="#818cf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    {p.val}
                  </text>
                  <text x={x} y={svgHeight - 10} textAnchor="middle" fill="#71717a" fontSize="10">
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
