"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { User, FriendActivity } from "@/types";
import { Users, Swords, Trophy, Flame, CheckCircle2, ArrowRight, Search, Award, Sparkles } from "lucide-react";
import ChallengeModal from "@/components/modals/ChallengeModal";
import { SEED_QUESTIONS } from "@/lib/seed-data";

export default function FriendsPage() {
  const [friends, setFriends] = useState<User[]>([]);
  const [activities, setActivities] = useState<FriendActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [challengeTarget, setChallengeTarget] = useState<User | null>(null);

  useEffect(() => {
    fetch("/api/friends")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setFriends(data.friends || []);
          setActivities(data.activities || []);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredFriends = friends.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.username.toLowerCase().includes(search.toLowerCase()) ||
    (f.institution && f.institution.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider">
          <Users className="w-4 h-4" /> Academic Social Network
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
          Friends & Peer Activity Feed
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Connect with high-performance peers, track their latest problem-solving achievements, and challenge them to 1v1 duels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Academic Activity Feed */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-400" />
            <span>Academic Activity Feed</span>
          </h2>

          <div className="space-y-3">
            {loading ? (
              <div className="text-center py-12 text-zinc-500 text-xs animate-pulse">
                Loading peer activity stream...
              </div>
            ) : activities.length === 0 ? (
              <div className="text-center py-12 text-zinc-400 text-xs">
                No peer activity recorded yet.
              </div>
            ) : (
              activities.map((act) => (
                <div
                  key={act.id}
                  className="p-5 rounded-2xl bg-surface-100 border border-surface-300 hover:border-zinc-500/50 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={act.userAvatar}
                        alt={act.username}
                        className="w-9 h-9 rounded-xl object-cover ring-1 ring-surface-300"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <Link href={`/${act.username}`} className="text-xs font-bold text-white hover:text-brand-300">
                            @{act.username}
                          </Link>
                          <span className="text-[10px] text-zinc-400">&bull; {act.timestamp}</span>
                        </div>
                        <h4 className="text-xs font-semibold text-brand-300 mt-0.5">{act.title}</h4>
                      </div>
                    </div>

                    {act.ratingChange && (
                      <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/20">
                        +{act.ratingChange} Elo
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed pl-12">{act.description}</p>

                  {act.questionId && (
                    <div className="pl-12 pt-1">
                      <Link
                        href={`/questions/${act.questionId}`}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-400 hover:text-brand-300"
                      >
                        <span>Attempt this question</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Friends Directory & Search */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Academic Peer Directory</span>
          </h2>

          <div className="p-4 rounded-2xl bg-surface-100 border border-surface-300 space-y-4">
            {/* Search peers */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search scholars by name or institution..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
              />
            </div>

            {/* List */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {filteredFriends.map((f) => (
                <div
                  key={f.id}
                  className="p-3 rounded-xl bg-surface-200/50 border border-surface-300/70 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <img src={f.avatar} alt={f.name} className="w-8 h-8 rounded-lg object-cover ring-1 ring-surface-300" />
                    <div className="overflow-hidden flex-1">
                      <div className="flex items-center gap-1">
                        <Link href={`/${f.username}`} className="text-xs font-bold text-white hover:text-brand-300 truncate">
                          {f.name}
                        </Link>
                      </div>
                      <p className="text-[10px] font-mono text-brand-400 truncate">@{f.username}</p>
                    </div>
                    <span className="font-mono text-xs font-bold text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded border border-accent-cyan/20">
                      {f.overallRating}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-surface-300/40">
                    <span className="truncate">{f.institution || f.examCategory}</span>
                    <button
                      type="button"
                      onClick={() => setChallengeTarget(f)}
                      className="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-[11px] font-bold flex items-center gap-1 transition-colors"
                    >
                      <Swords className="w-3 h-3 text-rose-400" />
                      <span>Duel</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Challenge modal helper */}
      {challengeTarget && (
        <ChallengeModal
          question={SEED_QUESTIONS[0]}
          isOpen={true}
          onClose={() => setChallengeTarget(null)}
        />
      )}
    </div>
  );
}
