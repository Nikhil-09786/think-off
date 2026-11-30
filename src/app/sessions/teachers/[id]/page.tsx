"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { TeacherProfile } from "@/types/sessions";
import { 
  ArrowLeft, 
  GraduationCap, 
  Star, 
  ShieldCheck, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Users, 
  Sparkles, 
  Check, 
  X,
  CreditCard,
  MessageCircle,
  Video
} from "lucide-react";

export default function TeacherProfilePage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const [teacher, setTeacher] = useState<TeacherProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Booking Modal State
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState<"individual" | "group">("individual");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string>("Tomorrow 10:00 AM");
  const [customDuration, setCustomDuration] = useState<number>(60);
  const [groupSeats, setGroupSeats] = useState<number>(40);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    fetch(`/api/sessions/teachers/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.teacher) {
          setTeacher(data.teacher);
          setSelectedTopics(data.teacher.specializedTopics.slice(0, 3));
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center">
        <p className="text-xs text-zinc-500 animate-pulse">Loading faculty credentials and availability slots...</p>
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="text-lg font-bold text-white">Faculty member not found</h2>
        <Link href="/sessions/teachers" className="text-xs text-brand-400 hover:underline">
          Return to Teacher Marketplace
        </Link>
      </div>
    );
  }

  const toggleTopic = (t: string) => {
    if (selectedTopics.includes(t)) {
      if (selectedTopics.length > 1) setSelectedTopics(selectedTopics.filter((x) => x !== t));
    } else {
      setSelectedTopics([...selectedTopics, t]);
    }
  };

  const calculatedCost = bookingType === "individual"
    ? Math.round((teacher.hourlyRateIndividual / 60) * customDuration)
    : Math.max(15, Math.ceil(teacher.groupClassBaseFee / groupSeats));

  const handleConfirmBooking = async () => {
    setIsBooking(true);
    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `${teacher.name} — Customized ${selectedTopics[0] || "Class"}`,
          subject: teacher.subjects[0] || "Computer Science",
          courseOrExam: "Customized Syllabus",
          topics: selectedTopics,
          sessionType: bookingType,
          teacherId: teacher.id,
          teacher: {
            id: teacher.id,
            name: teacher.name,
            avatar: teacher.avatar,
            headline: teacher.headline,
            rating: teacher.rating,
            institution: teacher.institution,
          },
          scheduledStartTime: selectedSlot,
          durationMinutes: customDuration,
          maxStudents: bookingType === "individual" ? 1 : 180,
          currentStudentsCount: 1,
          minStudentsRequired: bookingType === "individual" ? 1 : 10,
          pricePerStudent: calculatedCost,
          totalTeacherPayout: bookingType === "individual" ? calculatedCost : teacher.groupClassBaseFee,
          language: teacher.languages[0] || "Hinglish",
        }),
      });

      const data = await res.json();
      if (data.success && data.session) {
        setBookingSuccess(true);
        setTimeout(() => {
          router.push(`/sessions/${data.session.id}/live`);
        }, 1200);
      }
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-fade-in">
      {/* Back button */}
      <Link
        href="/sessions/teachers"
        className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Teacher Marketplace</span>
      </Link>

      {/* Main Faculty Hero Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-100 border border-surface-300 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-surface-300">
          <div className="flex items-start sm:items-center gap-5">
            <img
              src={teacher.avatar}
              alt={teacher.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-brand-500/30 shadow-glow"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-white">{teacher.name}</h1>
                {teacher.verifiedCredentials && (
                  <span className="p-1 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30" title="Verified Faculty Credentials">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-brand-300">{teacher.headline}</p>
              <p className="text-xs text-zinc-400">{teacher.institution} &middot; {teacher.teachingExperienceYears} Years Academic Experience</p>
            </div>
          </div>

          <button
            onClick={() => setBookingOpen(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-bold text-xs flex items-center gap-2 shadow-glow transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Teacher Now</span>
          </button>
        </div>

        {/* Bio & Philosophy */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">About Educator</h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">{teacher.bio}</p>
        </div>

        {/* Metric Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3.5 rounded-2xl bg-surface-200/50 border border-surface-300/60">
            <span className="text-[10px] text-zinc-400 uppercase font-medium block">Rating</span>
            <span className="font-mono text-lg font-bold text-amber-400 mt-0.5 block">★ {teacher.rating}</span>
            <span className="text-[10px] text-zinc-400">{teacher.totalReviewsCount} student ratings</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-surface-200/50 border border-surface-300/60">
            <span className="text-[10px] text-zinc-400 uppercase font-medium block">Scholars Taught</span>
            <span className="font-mono text-lg font-bold text-white mt-0.5 block">{teacher.totalStudentsTaught}+</span>
            <span className="text-[10px] text-emerald-400 font-medium">98% satisfaction</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-surface-200/50 border border-surface-300/60">
            <span className="text-[10px] text-zinc-400 uppercase font-medium block">1v1 Rate</span>
            <span className="font-mono text-lg font-bold text-accent-cyan mt-0.5 block">₹{teacher.hourlyRateIndividual} / hr</span>
            <span className="text-[10px] text-zinc-400">Exact topic duration</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-surface-200/50 border border-surface-300/60">
            <span className="text-[10px] text-zinc-400 uppercase font-medium block">Group Pool Rate</span>
            <span className="font-mono text-lg font-bold text-emerald-400 mt-0.5 block">₹{teacher.perStudentGroupRate} / student</span>
            <span className="text-[10px] text-zinc-400">Classmate pooling</span>
          </div>
        </div>
      </div>

      {/* Qualifications & Specialized Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Academic Credentials */}
        <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 space-y-4 shadow-xl">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-brand-400" />
            <span>Verified Credentials & Degrees</span>
          </h3>
          <div className="space-y-2">
            {teacher.qualifications.map((q, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-surface-200/50 border border-surface-300/60 flex items-center gap-2.5 text-xs text-zinc-200 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{q}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <p className="text-xs font-semibold text-zinc-400 mb-1.5">Languages of Instruction:</p>
            <div className="flex gap-2">
              {teacher.languages.map((l) => (
                <span key={l} className="px-2.5 py-1 rounded-lg bg-surface-200 text-xs text-zinc-300 font-medium">
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Specialized Topic Mastery */}
        <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 space-y-4 shadow-xl">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Specialized Topics Available for Booking</span>
          </h3>
          <p className="text-xs text-zinc-400">
            Select one or more topics. The teacher will focus only on your requested derivations:
          </p>
          <div className="flex flex-wrap gap-2">
            {teacher.specializedTopics.map((top) => {
              const isSelected = selectedTopics.includes(top);
              return (
                <button
                  key={top}
                  type="button"
                  onClick={() => toggleTopic(top)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-brand-500/20 border-brand-500 text-brand-300 shadow-sm"
                      : "bg-surface-200 border-surface-300 text-zinc-400 hover:text-white"
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand-400" />}
                  <span>{top}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Available Slots Calendar */}
      <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 space-y-4 shadow-xl">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Available Teaching Time Slots</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {teacher.availableSlots.map((slot, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-surface-200/50 border border-surface-300 flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-bold text-white">{slot.day}</p>
                <p className="text-zinc-400 font-mono mt-0.5">{slot.startTime} - {slot.endTime} IST</p>
              </div>
              <button
                onClick={() => {
                  setSelectedSlot(`${slot.day} ${slot.startTime}`);
                  setBookingOpen(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs transition-colors"
              >
                Select
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-surface-100 border border-surface-300 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-surface-300">
              <div>
                <h3 className="text-base font-bold text-white">Book Customized Class with {teacher.name}</h3>
                <p className="text-xs text-zinc-400">Configure what, when, and how you want to be taught</p>
              </div>
              <button onClick={() => setBookingOpen(false)} className="p-1.5 rounded-lg text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mode selection: 1v1 vs Group Class */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setBookingType("individual")}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  bookingType === "individual"
                    ? "bg-brand-500/20 border-brand-500 text-white"
                    : "bg-surface-200 border-surface-300 text-zinc-400 hover:text-white"
                }`}
              >
                <p className="text-xs font-bold text-white">1v1 Individual Session</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">Private live class & personal doubt clearing</p>
              </button>

              <button
                type="button"
                onClick={() => setBookingType("group")}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  bookingType === "group"
                    ? "bg-brand-500/20 border-brand-500 text-white"
                    : "bg-surface-200 border-surface-300 text-zinc-400 hover:text-white"
                }`}
              >
                <p className="text-xs font-bold text-white">Group Class (Pool with Classmates)</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">Split cost with up to 180 students</p>
              </button>
            </div>

            {/* Duration / Capacity */}
            {bookingType === "individual" ? (
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">Session Duration</label>
                <select
                  value={customDuration}
                  onChange={(e) => setCustomDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white focus:outline-none focus:border-brand-500"
                >
                  <option value={30}>30 Minutes (Quick Doubt Clarification)</option>
                  <option value={45}>45 Minutes (Single Topic Deep Dive)</option>
                  <option value={60}>60 Minutes (Standard 1-Hour Lecture)</option>
                  <option value={90}>90 Minutes (Comprehensive Topic + Problems)</option>
                  <option value={120}>120 Minutes (Full Exam Revision)</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Classmates Expected ({groupSeats} students):
                </label>
                <input
                  type="range"
                  min={10}
                  max={180}
                  step={5}
                  value={groupSeats}
                  onChange={(e) => setGroupSeats(Number(e.target.value))}
                  className="w-full accent-brand-500 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-zinc-400 mt-1">
                  <span>10 students</span>
                  <span>90 students (Standard Class)</span>
                  <span>180 students</span>
                </div>
              </div>
            )}

            {/* Selected Topics Summary */}
            <div className="p-3 rounded-xl bg-surface-200/50 border border-surface-300 text-xs space-y-1">
              <span className="text-[10px] text-zinc-400 uppercase font-semibold">Topics to be taught:</span>
              <p className="text-white font-medium">{selectedTopics.join(", ")}</p>
            </div>

            {/* Pricing Summary */}
            <div className="p-4 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-300 block">Total Due Per Student</span>
                <span className="font-mono text-xl font-extrabold text-white">₹{calculatedCost}</span>
              </div>
              <p className="text-[11px] text-zinc-400 text-right">
                Transparent pricing &bull; No long-term subscription
              </p>
            </div>

            {/* Confirm CTA */}
            <button
              onClick={handleConfirmBooking}
              disabled={isBooking || bookingSuccess}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet/90 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-glow transition-all"
            >
              {bookingSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Class Confirmed! Entering Live Classroom...</span>
                </>
              ) : isBooking ? (
                "Processing Booking..."
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  <span>Confirm Booking & Enter Live Classroom</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
