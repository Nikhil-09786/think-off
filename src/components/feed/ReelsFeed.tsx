"use client";

import React, { useState, useEffect, useRef } from "react";
import { Question, Subject, ExamCategory } from "@/types";
import QuestionReelCard from "./QuestionReelCard";
import { Flame, Compass, Sparkles, Filter, RefreshCw } from "lucide-react";

const FEED_TABS = [
  { id: "For You", label: "For You", icon: Sparkles },
  { id: "Following / Friends", label: "Friends Activity", icon: Compass },
  { id: "Trending", label: "Trending", icon: Flame },
  { id: "New Questions", label: "New Questions" },
  { id: "Unsolved", label: "Unsolved Challenges" },
];

const SUBJECT_OPTIONS: (Subject | "All")[] = [
  "All",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "General Studies",
  "Computer Science",
];

export default function ReelsFeed() {
  const [activeTab, setActiveTab] = useState("For You");
  const [selectedSubject, setSelectedSubject] = useState<Subject | "All">("All");
  const [selectedExam, setSelectedExam] = useState<ExamCategory | "All">("All");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeTab) params.append("feed", activeTab);
      if (selectedSubject !== "All") params.append("subject", selectedSubject);
      if (selectedExam !== "All") params.append("exam", selectedExam);

      const res = await fetch(`/api/questions?${params.toString()}`);
      const data = await res.json();
      if (data.success && data.questions) {
        setQuestions(data.questions);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [activeTab, selectedSubject, selectedExam]);

  // Scroll to index helper
  const scrollToIndex = (index: number) => {
    if (containerRef.current) {
      const cards = containerRef.current.querySelectorAll(".reels-card");
      if (cards[index]) {
        cards[index].scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "j") {
        if (containerRef.current) {
          containerRef.current.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" });
        }
      } else if (e.key === "ArrowUp" || e.key === "k") {
        if (containerRef.current) {
          containerRef.current.scrollBy({ top: -window.innerHeight * 0.8, behavior: "smooth" });
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative w-full flex flex-col h-[calc(100vh-65px)] overflow-hidden">
      {/* Top Filter and Category Bar */}
      <div className="z-10 px-4 py-2.5 bg-surface-50/80 backdrop-blur-md border-b border-surface-300 flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Feed Selection Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {FEED_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-brand-500 text-white shadow-glow"
                    : "bg-surface-200/60 text-zinc-400 hover:text-white hover:bg-surface-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Subject Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 text-xs">
          <Filter className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value as any)}
            className="bg-surface-200 border border-surface-300 rounded-xl px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-brand-500"
          >
            {SUBJECT_OPTIONS.map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>

          <select
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value as any)}
            className="bg-surface-200 border border-surface-300 rounded-xl px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Examinations</option>
            <option value="JEE Advanced">JEE Advanced</option>
            <option value="JEE Main">JEE Main</option>
            <option value="NEET">NEET</option>
            <option value="UPSC">UPSC</option>
            <option value="GATE">GATE</option>
          </select>
        </div>
      </div>

      {/* The Reels Vertical Container */}
      <div ref={containerRef} className="reels-container flex-1 w-full">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full space-y-3">
            <RefreshCw className="w-8 h-8 text-brand-400 animate-spin" />
            <p className="text-xs text-zinc-400 font-medium">Curating academic discovery feed...</p>
          </div>
        ) : questions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full space-y-3 px-4 text-center">
            <p className="text-sm font-semibold text-zinc-300">No questions found matching your filter.</p>
            <p className="text-xs text-zinc-500 max-w-sm">
              Try switching tabs or resetting the subject filter to discover high-yield questions across other categories.
            </p>
            <button
              onClick={() => {
                setActiveTab("For You");
                setSelectedSubject("All");
                setSelectedExam("All");
              }}
              className="px-4 py-2 rounded-xl bg-brand-500 text-white text-xs font-semibold shadow-glow"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          questions.map((q, idx) => (
            <QuestionReelCard
              key={q.id}
              question={q}
              onNext={idx < questions.length - 1 ? () => scrollToIndex(idx + 1) : undefined}
            />
          ))
        )}
      </div>
    </div>
  );
}
