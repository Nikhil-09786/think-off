"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { ExamCategory, Subject } from "@/types";
import { Check, Sparkles, User, BookOpen, GraduationCap, ArrowRight, X } from "lucide-react";

const EXAM_CATEGORIES: ExamCategory[] = [
  "JEE Advanced",
  "JEE Main",
  "NEET",
  "UPSC",
  "GATE",
  "SSC",
  "Banking",
  "Olympiad",
  "Foundation"
];

const ALL_SUBJECTS: Subject[] = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "General Studies",
  "Computer Science",
  "Reasoning",
  "Ethics & Essay"
];

const INDIAN_STATES = [
  "Rajasthan", "Delhi", "Karnataka", "Maharashtra", "Tamil Nadu", 
  "Uttar Pradesh", "Telangana", "West Bengal", "Gujarat", "Kerala", 
  "Bihar", "Madhya Pradesh", "Punjab", "Haryana", "Andhra Pradesh"
];

export default function OnboardingModal() {
  const { user, showOnboarding, setShowOnboarding, updateProfile } = useAuth();
  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username);
  const [avatar, setAvatar] = useState(user.avatar);
  const [country, setCountry] = useState(user.country || "India");
  const [state, setState] = useState(user.state || "Rajasthan");
  const [institution, setInstitution] = useState(user.institution || "");
  const [educationLevel, setEducationLevel] = useState(user.educationLevel || "Class 12");
  const [examCategory, setExamCategory] = useState<ExamCategory>(user.examCategory || "JEE Advanced");
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>(user.subjectsOfInterest || ["Mathematics", "Physics"]);
  const [expertise, setExpertise] = useState(user.areasOfExpertise.join(", "));
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!showOnboarding) return null;

  const toggleSubject = (sub: Subject) => {
    if (selectedSubjects.includes(sub)) {
      if (selectedSubjects.length > 1) {
        setSelectedSubjects(selectedSubjects.filter(s => s !== sub));
      }
    } else {
      setSelectedSubjects([...selectedSubjects, sub]);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await updateProfile({
      name,
      username: username.toLowerCase().replace(/[^a-z0-9_]/g, ""),
      avatar,
      country,
      state,
      institution,
      educationLevel,
      examCategory,
      subjectsOfInterest: selectedSubjects,
      areasOfExpertise: expertise.split(",").map(s => s.trim()).filter(Boolean)
    });
    setIsSubmitting(false);
    setShowOnboarding(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-surface-100 border border-surface-300 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-surface-300 flex items-center justify-between bg-surface-200/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Academic Identity Onboarding</h2>
              <p className="text-xs text-zinc-400">Step {step} of 3: Build your competitive verified profile</p>
            </div>
          </div>
          <button
            onClick={() => setShowOnboarding(false)}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-surface-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-surface-300 h-1">
          <div
            className="bg-brand-500 h-full transition-all duration-300 ease-out"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto max-h-[70vh] space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-2">
                <User className="w-4 h-4 text-brand-400" /> Personal & Public Handle
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-sm"
                    placeholder="e.g. Rahul Sharma"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">Unique Username</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-zinc-500 text-sm">@</span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
                      className="w-full pl-8 pr-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-sm font-mono"
                      placeholder="username"
                    />
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    Public Profile URL: <span className="text-brand-400 font-mono">thinkoff.com/@{username || "username"}</span>
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Avatar Image URL</label>
                <input
                  type="text"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 text-sm font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">Country</label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">State</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-white text-sm focus:outline-none focus:border-brand-500"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-brand-400" /> Academic Affiliation & Exam Focus
              </h3>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Educational Institution / Coaching</label>
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="e.g. Allen Career Institute, Kota / IIT Delhi / St. Stephen's"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-white text-sm focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Current Education Stage</label>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-white text-sm focus:outline-none focus:border-brand-500"
                >
                  <option value="Class 11">Class 11</option>
                  <option value="Class 12">Class 12</option>
                  <option value="Dropper / Dedicated Prep">Dropper / Dedicated Prep</option>
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Graduate">Graduate</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-2">Target Competitive Examination</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {EXAM_CATEGORIES.map((cat) => {
                    const isSelected = examCategory === cat;
                    return (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => setExamCategory(cat)}
                        className={`p-3 rounded-xl border text-left text-xs font-medium transition-all ${
                          isSelected
                            ? "bg-brand-500/20 border-brand-500 text-white shadow-glow"
                            : "bg-surface-200 border-surface-300 text-zinc-400 hover:text-white hover:border-zinc-500"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{cat}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-brand-400" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand-400" /> Subjects of Interest & Areas of Strength
              </h3>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-2">Select Your Subjects of Focus</label>
                <div className="flex flex-wrap gap-2">
                  {ALL_SUBJECTS.map((sub) => {
                    const isSelected = selectedSubjects.includes(sub);
                    return (
                      <button
                        type="button"
                        key={sub}
                        onClick={() => toggleSubject(sub)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all flex items-center gap-2 ${
                          isSelected
                            ? "bg-brand-500/20 border-brand-500 text-white shadow-glow"
                            : "bg-surface-200 border-surface-300 text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-brand-400" />}
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Specific Areas of Expertise (comma separated)</label>
                <input
                  type="text"
                  value={expertise}
                  onChange={(e) => setExpertise(e.target.value)}
                  placeholder="e.g. Definite Integrals, Rotational Dynamics, Constitutional Law"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-200 border border-surface-300 text-white text-sm focus:outline-none focus:border-brand-500"
                />
                <p className="text-[11px] text-zinc-500 mt-1">
                  The AI Teacher and Question Feed will adapt to your declared strengths and diagnostic weaknesses.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-200/60 border border-surface-300 space-y-2">
                <p className="text-xs font-medium text-zinc-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Think-Off Rating Integrity
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Your competitive subject ratings (Mathematics, Physics, etc.) will start at **1800 Elo baseline** and dynamically fluctuate after every verified AI-evaluated submission and timed contest.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-surface-300 bg-surface-200/50 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-medium flex items-center gap-2 shadow-glow transition-all"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white text-xs font-medium flex items-center gap-2 shadow-glow-lg transition-all"
            >
              {isSubmitting ? "Finalizing Profile..." : "Complete Setup & Enter Arena"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
