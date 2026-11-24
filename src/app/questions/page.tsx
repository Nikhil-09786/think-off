"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Question, Subject, ExamCategory, Difficulty } from "@/types";
import LatexRenderer from "@/components/math/LatexRenderer";
import { Search, Filter, Layers, Clock, CheckCircle2, ArrowRight, Zap, Sparkles } from "lucide-react";

export default function QuestionsCatalogPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedExam, setSelectedExam] = useState("All");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedDiff, setSelectedDiff] = useState("All");

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedExam !== "All") params.append("exam", selectedExam);
    if (selectedSubject !== "All") params.append("subject", selectedSubject);
    if (selectedDiff !== "All") params.append("difficulty", selectedDiff);
    if (search.trim()) params.append("query", search.trim());

    setLoading(true);
    fetch(`/api/questions?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.questions) {
          setQuestions(data.questions);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedExam, selectedSubject, selectedDiff, search]);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-wider">
            <Layers className="w-4 h-4" /> Academic Question Repository
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Explore & Solve Problems
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Curated competitive problems with step rubrics and AI-verified solutions
          </p>
        </div>

        <Link
          href="/admin?action=new_question"
          className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs flex items-center gap-2 shadow-glow self-start transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>Contribute New Problem</span>
        </Link>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="p-4 rounded-2xl bg-surface-100 border border-surface-300 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problems by title, theorem, keyword..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
            className="px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-zinc-200 text-xs focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Examinations</option>
            <option value="JEE Advanced">JEE Advanced</option>
            <option value="JEE Main">JEE Main</option>
            <option value="NEET">NEET</option>
            <option value="UPSC">UPSC</option>
            <option value="GATE">GATE</option>
          </select>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-zinc-200 text-xs focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Subjects</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Biology">Biology</option>
            <option value="General Studies">General Studies</option>
            <option value="Computer Science">Computer Science</option>
          </select>

          <select
            value={selectedDiff}
            onChange={(e) => setSelectedDiff(e.target.value)}
            className="px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-zinc-200 text-xs focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
            <option value="Olympiad">Olympiad</option>
          </select>
        </div>
      </div>

      {/* Problem Cards List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-16 text-zinc-500 text-xs animate-pulse">
            Loading problem catalog...
          </div>
        ) : questions.length === 0 ? (
          <div className="text-center py-16 text-zinc-400 text-xs">
            No questions found. Try resetting filters.
          </div>
        ) : (
          questions.map((q) => (
            <div
              key={q.id}
              className="p-6 rounded-2xl bg-surface-100 border border-surface-300 hover:border-zinc-500/60 transition-all space-y-4 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30">
                    {q.examCategory}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-surface-200 text-zinc-300 border border-surface-300">
                    {q.subject} / {q.topic}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/30">
                    {q.difficulty}
                  </span>
                </div>

                <Link
                  href={`/questions/${q.id}`}
                  className="text-base font-bold text-white hover:text-brand-300 transition-colors block"
                >
                  {q.title}
                </Link>

                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                  {q.statement.replace(/\$\$[\s\S]*?\$\$/g, "[Formula]").replace(/\$[^\$]+?\$/g, "[Math]")}
                </p>

                <div className="flex items-center gap-4 text-[11px] text-zinc-400 pt-1">
                  <span className="flex items-center gap-1 text-amber-400">
                    <Clock className="w-3.5 h-3.5" /> {Math.floor(q.timeLimitSeconds / 60)} min limit
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {q.accuracy}% Accuracy
                  </span>
                  <span>{q.submissionsCount} submissions</span>
                </div>
              </div>

              {/* Action */}
              <div className="flex md:flex-col items-center justify-end gap-2 shrink-0">
                <Link
                  href={`/questions/${q.id}`}
                  className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-glow transition-all"
                >
                  <Zap className="w-4 h-4 text-amber-300" />
                  <span>Solve Problem</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
