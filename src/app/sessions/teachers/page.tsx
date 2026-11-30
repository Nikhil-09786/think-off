"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { TeacherProfile } from "@/types/sessions";
import { 
  GraduationCap, 
  Search, 
  Filter, 
  Star, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  Users, 
  Sparkles,
  Calendar
} from "lucide-react";

export default function TeacherMarketplacePage() {
  const [teachers, setTeachers] = useState<TeacherProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedSubject !== "All") params.append("subject", selectedSubject);
    if (search.trim()) params.append("q", search.trim());

    setLoading(true);
    fetch(`/api/sessions/teachers?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.teachers) {
          setTeachers(data.teachers);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedSubject, search]);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider">
          <GraduationCap className="w-4 h-4" /> Academic Marketplace
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
          Discover Specialized Domain Faculty
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Hire verified educators for 1v1 topic explanations, doubt resolution, or customized group revision sessions.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-surface-100 border border-surface-300 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by teacher name, topic (e.g. DFT, King's Rule), or college..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 font-sans"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-zinc-500" />
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-zinc-200 focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Subjects</option>
            <option value="Computer Science">Computer Science & DSP</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="General Studies">General Studies & Polity</option>
          </select>
        </div>
      </div>

      {/* Teachers Grid */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-16 text-zinc-500 text-xs animate-pulse">
            Loading verified educators...
          </div>
        ) : teachers.length === 0 ? (
          <div className="text-center py-16 text-zinc-400 text-xs">
            No teachers found matching your filters.
          </div>
        ) : (
          teachers.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-3xl bg-surface-100 border border-surface-300 hover:border-zinc-500/60 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl"
            >
              <div className="flex items-start gap-5 flex-1">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-brand-500/30 shrink-0"
                />
                <div className="space-y-2 flex-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-white">{t.name}</h3>
                      {t.verifiedCredentials && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
                          <ShieldCheck className="w-3 h-3 text-brand-400" /> Verified Faculty
                        </span>
                      )}
                      <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400" /> {t.rating} ({t.totalReviewsCount} reviews)
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-brand-300 mt-0.5">{t.headline}</p>
                    <p className="text-[11px] text-zinc-400">{t.institution} &middot; {t.teachingExperienceYears} years experience</p>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed font-sans line-clamp-2">
                    {t.bio}
                  </p>

                  {/* Specialized Topics Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[10px] font-bold uppercase text-zinc-400">Specialized In:</span>
                    {t.specializedTopics.map((top, idx) => (
                      <span key={idx} className="text-[10px] font-medium px-2 py-0.5 rounded-lg bg-surface-200 text-zinc-200 border border-surface-300/60">
                        {top}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pricing & Booking CTA */}
              <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-surface-300 shrink-0">
                <div className="text-left md:text-right space-y-0.5">
                  <div className="text-xs text-zinc-400">
                    Individual 1v1: <strong className="text-white font-mono text-sm">₹{t.hourlyRateIndividual} / hr</strong>
                  </div>
                  <div className="text-xs text-emerald-400 font-medium">
                    Group Class: <strong>₹{t.perStudentGroupRate} / student</strong> (Pooled)
                  </div>
                  <p className="text-[10px] text-zinc-400 flex items-center md:justify-end gap-1 pt-1">
                    <Calendar className="w-3 h-3 text-brand-400" /> Available slots tomorrow
                  </p>
                </div>

                <Link
                  href={`/sessions/teachers/${t.id}`}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-glow transition-all"
                >
                  <span>Book or Create Class</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
