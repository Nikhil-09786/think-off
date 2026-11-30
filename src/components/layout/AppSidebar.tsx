"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { 
  Compass, 
  Flame, 
  Layers, 
  Award, 
  Bot, 
  Trophy, 
  Users, 
  User as UserIcon, 
  ShieldCheck, 
  Sparkles, 
  FileText,
  Video,
  GraduationCap,
  Calendar,
  PlusCircle,
  Briefcase,
  Users2,
  Brain,
  Clock,
  Sparkles as SparklesIcon
} from "lucide-react";

export const MAIN_NAV_ITEMS = [
  { label: "Home (Feed)", href: "/", icon: Flame, badge: "Live" },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Questions", href: "/questions", icon: Layers },
  { label: "Submissions", href: "/submissions", icon: FileText },
  { label: "Friends & Feed", href: "/friends", icon: Users },
  { label: "Leaderboards", href: "/leaderboards", icon: Trophy },
  { label: "Contests", href: "/contests", icon: Award, count: "1 Live" },
];

export const SESSIONS_NAV_ITEMS = [
  { label: "Sessions Hub", href: "/sessions", icon: Video, badge: "NEW", highlight: true },
  { label: "Group Classes", href: "/sessions/classes", icon: Users2 },
  { label: "Discover Teachers", href: "/sessions/teachers", icon: GraduationCap },
  { label: "Create Request", href: "/sessions/request", icon: PlusCircle },
  { label: "AI Classroom", href: "/sessions/ai", icon: Brain },
  { label: "Learning Requests", href: "/sessions/requests", icon: SparklesIcon },
  { label: "Study Plan Gen", href: "/sessions/plan", icon: Calendar },
  { label: "My Sessions", href: "/sessions/my-sessions", icon: Clock },
  { label: "Teacher Portal", href: "/sessions/teacher-dashboard", icon: Briefcase },
];

export const OTHER_NAV_ITEMS = [
  { label: "AI Teacher", href: "/ai-teacher", icon: Bot, highlight: true },
  { label: "My Profile", href: "/profile", icon: UserIcon },
  { label: "Admin Panel", href: "/admin", icon: ShieldCheck, adminOnly: true },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-surface-300 bg-surface-50 h-screen sticky top-0 select-none z-30">
      {/* Brand Header */}
      <div className="p-5 border-b border-surface-300">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-violet flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-wider text-white">THINK-OFF</span>
              <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-400 border border-brand-500/30">
                PRO
              </span>
            </div>
            <p className="text-[11px] font-medium text-zinc-400">Think. Solve. Submit. Compete.</p>
          </div>
        </Link>
      </div>

      {/* User Quick Academic Card */}
      <div className="p-3.5 mx-3 mt-3 rounded-xl bg-surface-100 border border-surface-300/80">
        <div className="flex items-center gap-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-lg object-cover ring-1 ring-surface-400"
          />
          <div className="overflow-hidden flex-1">
            <p className="text-xs font-semibold text-white truncate">{user.name}</p>
            <p className="text-[11px] font-mono text-brand-400">@{user.username}</p>
          </div>
        </div>
        <div className="mt-2.5 pt-2 border-t border-surface-300/60 flex items-center justify-between text-[11px]">
          <span className="text-zinc-400 font-medium">Elo Rating</span>
          <span className="font-mono font-bold text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded border border-accent-cyan/20">
            {user.overallRating}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-3 space-y-4 overflow-y-auto">
        {/* Core Arena Section */}
        <div className="space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 px-3 pb-1">
            Problem Solving & Arena
          </p>
          {MAIN_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? "bg-brand-500/15 border border-brand-500/40 text-brand-400 font-semibold shadow-sm"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-surface-200 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? "text-brand-400" : "text-zinc-400"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse">
                    {item.badge}
                  </span>
                )}
                {item.count && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* THINK-OFF SESSIONS Section */}
        <div className="space-y-1 pt-1 border-t border-surface-300/60">
          <div className="flex items-center justify-between px-3 pb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400">
              Think-Off Sessions
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-brand-500/20 text-brand-300">
              ON-DEMAND
            </span>
          </div>
          {SESSIONS_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href === "/sessions" && pathname.startsWith("/sessions/"));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? "bg-brand-500/20 border border-brand-500/50 text-brand-300 font-semibold shadow-sm"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-surface-200 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? "text-brand-400" : "text-zinc-400"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-brand-500/30 text-brand-300 border border-brand-500/40">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* AI & Profiles */}
        <div className="space-y-1 pt-1 border-t border-surface-300/60">
          {OTHER_NAV_ITEMS.map((item) => {
            if (item.adminOnly && !user.isAdmin) return null;
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? "bg-brand-500/15 border border-brand-500/40 text-brand-400 font-semibold shadow-sm"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-surface-200 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? "text-brand-400" : item.highlight ? "text-accent-violet" : "text-zinc-400"}`} />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Target Exam Info Footer */}
      <div className="p-3.5 border-t border-surface-300 bg-surface-100/60 text-xs">
        <div className="flex items-center justify-between text-zinc-400 mb-1">
          <span className="text-[11px] uppercase tracking-wider font-semibold">Active Category</span>
          <span className="font-mono text-brand-400 font-semibold">{user.examCategory}</span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span>Streak: <strong className="text-amber-400">🔥 {user.streakDays}d</strong></span>
          <span>Rank: <strong className="text-zinc-200">#{user.globalRank}</strong></span>
        </div>
      </div>
    </aside>
  );
}
