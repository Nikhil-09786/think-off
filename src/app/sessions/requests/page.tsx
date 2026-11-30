"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Sparkles, Users, Clock, Calendar, Search, Filter, 
  IndianRupee, CheckCircle2, ChevronRight, BookOpen, Send, Check, ShieldCheck
} from "lucide-react";
import { LearningRequest } from "@/types/sessions";

export default function LearningRequestsPage() {
  const [requests, setRequests] = useState<LearningRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  
  // Proposal state
  const [activeProposalRequest, setActiveProposalRequest] = useState<LearningRequest | null>(null);
  const [proposalBid, setProposalBid] = useState<number>(1500);
  const [proposalNote, setProposalNote] = useState<string>("");
  const [proposalSubmitted, setProposalSubmitted] = useState<boolean>(false);
  
  // Co-join state
  const [joinedRequestIds, setJoinedRequestIds] = useState<string[]>([]);

  useEffect(() => {
    async function loadRequests() {
      try {
        const res = await fetch("/api/sessions/requests");
        const data = await res.json();
        setRequests(data.requests || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadRequests();
  }, []);

  const filteredRequests = requests.filter(r => {
    if (selectedSubject !== "All" && r.subject !== selectedSubject) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchSubject = r.subject.toLowerCase().includes(q);
      const matchCourse = r.courseOrExam.toLowerCase().includes(q);
      const matchTopics = r.topics.some(t => t.title.toLowerCase().includes(q));
      if (!matchSubject && !matchCourse && !matchTopics) return false;
    }
    return true;
  });

  const subjects = ["All", "Computer Science", "Mathematics", "Physics", "Chemistry", "General Studies"];

  const handleCoJoin = (reqId: string) => {
    if (!joinedRequestIds.includes(reqId)) {
      setJoinedRequestIds([...joinedRequestIds, reqId]);
    }
  };

  const handleOpenProposal = (req: LearningRequest) => {
    setActiveProposalRequest(req);
    setProposalBid(req.budgetPerStudent * (req.potentialClassmatesCount || 20));
    setProposalNote(`Hello ${req.studentName}! I have specialized in ${req.courseOrExam} for over 10 years. I can cover all ${req.topics.length} topics thoroughly with step-by-step problem sets.`);
    setProposalSubmitted(false);
  };

  const submitProposal = () => {
    setProposalSubmitted(true);
    setTimeout(() => {
      setActiveProposalRequest(null);
      setProposalSubmitted(false);
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20">
              On-Demand Student Marketplace
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Students ask, Teachers bid
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Student Learning Requests
          </h1>
          <p className="text-muted-foreground text-sm mt-1 max-w-2xl">
            Browse customized syllabus requests submitted by students preparing for upcoming examinations. Co-join an open request to pool costs or submit a teaching proposal.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/sessions/request"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium text-sm transition-colors shadow-lg shadow-violet-600/25"
          >
            <Sparkles className="w-4 h-4" />
            Post Your Learning Request
          </Link>
          <Link
            href="/sessions/teacher-dashboard"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-2 hover:bg-surface-3 text-foreground font-medium text-sm transition-colors border border-border"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Teacher Portal
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search requests by topic, college, or exam..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-1 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-violet-500/50 text-sm"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          {subjects.map(s => (
            <button
              key={s}
              onClick={() => setSelectedSubject(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedSubject === s
                  ? "bg-violet-600 text-white"
                  : "bg-surface-1 text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Requests Feed */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-44 rounded-2xl bg-surface-1 border border-border animate-pulse" />
          ))}
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-surface-1 border border-border">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
          <h3 className="text-base font-semibold text-foreground">No open requests for this filter</h3>
          <p className="text-sm text-muted-foreground mt-1 mb-4">
            Post your own custom syllabus request and faculty will bid to teach it!
          </p>
          <Link
            href="/sessions/request"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-medium hover:bg-violet-700"
          >
            Post Syllabus Request
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map(req => {
            const hasJoined = joinedRequestIds.includes(req.id);
            const classmatesCount = (req.potentialClassmatesCount || 20) + (hasJoined ? 1 : 0);

            return (
              <div 
                key={req.id}
                className="rounded-2xl bg-surface-1 border border-border hover:border-violet-500/30 transition-all p-5 shadow-sm"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left: Student & Request Meta */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <img
                        src={req.studentAvatar}
                        alt={req.studentName}
                        className="w-9 h-9 rounded-full object-cover border border-border"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-foreground">{req.studentName}</span>
                          {req.institution && (
                            <span className="text-xs text-muted-foreground">• {req.institution}</span>
                          )}
                          <span className="text-xs text-muted-foreground">• {req.createdAt}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20">
                            {req.subject}
                          </span>
                          <span className="text-xs font-medium text-foreground">
                            {req.courseOrExam}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Topics Requested */}
                    <div className="mt-3">
                      <div className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-1.5">
                        Requested Topics ({req.topics.length}):
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {req.topics.map((t, idx) => (
                          <span 
                            key={idx}
                            className="px-2.5 py-1 rounded-lg text-xs bg-surface-2 text-foreground border border-border flex items-center gap-1.5"
                          >
                            <span>{t.title}</span>
                            <span className="text-[10px] text-muted-foreground">({t.estimatedMinutes}m)</span>
                            {t.priority === "High" && (
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" title="High Priority" />
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Timeline & Parameters */}
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-violet-400" />
                        <strong>Exam Date:</strong> {req.examDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" />
                        <strong>Available Time:</strong> {req.availableDurationMinutes} mins
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-emerald-400" />
                        <strong className="text-emerald-400">{classmatesCount} classmates</strong> looking to co-study
                      </span>
                    </div>
                  </div>

                  {/* Right: Budget & Actions */}
                  <div className="lg:text-right shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-border flex lg:flex-col items-center lg:items-end justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase font-medium text-muted-foreground block">Max Student Budget</span>
                      <div className="flex items-baseline gap-1 lg:justify-end">
                        <span className="text-xl font-black text-foreground">₹{req.budgetPerStudent}</span>
                        <span className="text-xs text-muted-foreground">/ student</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCoJoin(req.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                          hasJoined
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 cursor-default"
                            : "bg-surface-2 hover:bg-surface-3 text-foreground border-border"
                        }`}
                      >
                        {hasJoined ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            Joined Pool
                          </>
                        ) : (
                          <>
                            <Users className="w-3.5 h-3.5 text-violet-400" />
                            Join Request
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => handleOpenProposal(req)}
                        className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-md shadow-violet-600/20 transition-colors flex items-center gap-1"
                      >
                        <Send className="w-3 h-3" />
                        Teach Class
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Teacher Proposal Submission Modal */}
      {activeProposalRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-surface-1 border border-border p-6 shadow-2xl relative">
            <button
              onClick={() => setActiveProposalRequest(null)}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground text-sm font-semibold"
            >
              ✕
            </button>

            {!proposalSubmitted ? (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20">
                    Faculty Class Proposal
                  </span>
                  <span className="text-xs text-muted-foreground">{activeProposalRequest.courseOrExam}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Submit Customized Teaching Offer
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Propose your session terms directly to {activeProposalRequest.studentName} and their {activeProposalRequest.potentialClassmatesCount || 20} co-enrolled classmates.
                </p>

                <div className="my-5 space-y-4">
                  <div>
                    <label className="text-xs font-medium text-foreground block mb-1">
                      Total Class Fee Quote (INR ₹)
                    </label>
                    <div className="relative">
                      <IndianRupee className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="number"
                        value={proposalBid}
                        onChange={(e) => setProposalBid(Number(e.target.value))}
                        className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface-2 border border-border text-foreground text-sm focus:outline-none focus:border-violet-500/50"
                      />
                    </div>
                    <span className="text-[11px] text-muted-foreground mt-1 block">
                      Pooled across ~{activeProposalRequest.potentialClassmatesCount || 20} students = ~₹{Math.round(proposalBid / (activeProposalRequest.potentialClassmatesCount || 20))} / student.
                    </span>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-foreground block mb-1">
                      Teaching Plan & Pedagogy Note
                    </label>
                    <textarea
                      rows={3}
                      value={proposalNote}
                      onChange={(e) => setProposalNote(e.target.value)}
                      className="w-full p-3 rounded-xl bg-surface-2 border border-border text-foreground text-xs focus:outline-none focus:border-violet-500/50 resize-none"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveProposalRequest(null)}
                    className="flex-1 py-2.5 rounded-xl bg-surface-2 hover:bg-surface-3 text-muted-foreground text-xs font-medium border border-border"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitProposal}
                    className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-lg shadow-violet-600/25 flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Proposal
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Proposal Submitted!
                </h3>
                <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
                  Your customized class offer has been sent to {activeProposalRequest.studentName}. Once accepted, a live classroom room will be generated.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
