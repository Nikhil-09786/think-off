"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Session, ClassroomDoubt, ClassroomMessage } from "@/types/sessions";
import LatexRenderer from "@/components/math/LatexRenderer";
import { useAuth } from "@/lib/auth-context";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Share2, 
  HelpCircle, 
  MessageSquare, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Send, 
  ThumbsUp, 
  ArrowRight,
  ArrowLeft, 
  Edit3, 
  Layers, 
  Square, 
  Circle, 
  RotateCcw, 
  Check, 
  ChevronRight, 
  FileText,
  AlertCircle,
  BrainCircuit,
  ScreenShare
} from "lucide-react";

export default function LiveClassroomPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { user } = useAuth();

  const [session, setSession] = useState<Session | null>(null);
  const [doubts, setDoubts] = useState<ClassroomDoubt[]>([]);
  const [messages, setMessages] = useState<ClassroomMessage[]>([]);
  const [loading, setLoading] = useState(true);

  // Classroom Media Controls
  const [videoOn, setVideoOn] = useState(true);
  const [micOn, setMicOn] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [mainView, setMainView] = useState<"whiteboard" | "presentation" | "video">("whiteboard");

  // Right Panel Tab
  const [sideTab, setSideTab] = useState<"doubts" | "chat" | "ai_assistant" | "students">("doubts");

  // Chat & Doubt Inputs
  const [chatInput, setChatInput] = useState("");
  const [newDoubtText, setNewDoubtText] = useState("");
  const [newDoubtLatex, setNewDoubtLatex] = useState("");
  const [showDoubtForm, setShowDoubtForm] = useState(false);

  // Digital Whiteboard Canvas State
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawColor, setDrawColor] = useState("#6366f1"); // Electric violet
  const [lineWidth, setLineWidth] = useState(3);
  const [tool, setTool] = useState<"pen" | "eraser">("pen");

  // AI Assistant Tab state
  const [aiQuizGenerated, setAiQuizGenerated] = useState(false);

  // Fetch session & classroom data
  useEffect(() => {
    Promise.all([
      fetch(`/api/sessions/${id}`).then((r) => r.json()),
      fetch(`/api/sessions/${id}/classroom`).then((r) => r.json()),
    ])
      .then(([sData, cData]) => {
        if (sData.success) setSession(sData.session);
        if (cData.success) {
          setDoubts(cData.doubts || []);
          setMessages(cData.messages || []);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  // Setup whiteboard canvas
  useEffect(() => {
    if (mainView === "whiteboard" && canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = canvas.parentElement?.clientHeight || 500;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
      }
    }
  }, [mainView]);

  // Whiteboard drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.strokeStyle = tool === "eraser" ? "#0c0d12" : drawColor;
    ctx.lineWidth = tool === "eraser" ? lineWidth * 4 : lineWidth;
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearWhiteboard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const stampFormula = (formula: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.font = "16px monospace";
      ctx.fillStyle = drawColor;
      ctx.fillText(formula, 50, 80);
    }
  };

  // Chat message submission
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const tempMsg: ClassroomMessage = {
      id: `msg_${Date.now()}`,
      senderId: user.id,
      senderName: user.name,
      senderRole: "student",
      senderAvatar: user.avatar,
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, tempMsg]);
    setChatInput("");

    fetch(`/api/sessions/${id}/classroom`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "send_message", message: tempMsg }),
    }).catch(() => {});
  };

  // Doubt submission
  const handleSubmitDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDoubtText.trim()) return;

    const tempDoubt: ClassroomDoubt = {
      id: `dbt_${Date.now()}`,
      studentId: user.id,
      studentName: user.name,
      studentAvatar: user.avatar,
      questionText: newDoubtText,
      latexFormula: newDoubtLatex || undefined,
      topicTag: session?.topics[0] || "General",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "queue",
      upvotes: 1,
    };

    setDoubts((prev) => [tempDoubt, ...prev]);
    setNewDoubtText("");
    setNewDoubtLatex("");
    setShowDoubtForm(false);

    fetch(`/api/sessions/${id}/classroom`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "submit_doubt", doubt: tempDoubt }),
    }).catch(() => {});
  };

  const handleUpvoteDoubt = (doubtId: string) => {
    setDoubts((prev) =>
      prev.map((d) => (d.id === doubtId ? { ...d, upvotes: d.upvotes + 1 } : d))
    );
  };

  if (loading) {
    return (
      <div className="h-[calc(100vh-65px)] flex items-center justify-center bg-surface-50 text-xs text-zinc-400 animate-pulse">
        Initializing WebRTC interactive classroom stream & whiteboard canvas...
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-65px)] flex flex-col bg-surface-50 overflow-hidden select-none animate-fade-in">
      {/* Top Classroom Control Header */}
      <header className="px-4 py-2.5 bg-surface-100 border-b border-surface-300 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <Link
            href="/sessions"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-surface-200 transition-colors"
            title="Leave classroom"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <h1 className="text-xs sm:text-sm font-bold text-white truncate max-w-sm sm:max-w-md">
                {session?.title || "Digital Signal Processing — 5 Topics Crash Revision"}
              </h1>
            </div>
            <p className="text-[11px] text-zinc-400 truncate">
              {session?.teacher?.name} &middot; {session?.currentStudentsCount || 94} students attending live
            </p>
          </div>
        </div>

        {/* View Switcher Pills */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-surface-200 border border-surface-300 text-xs">
          <button
            onClick={() => setMainView("whiteboard")}
            className={`px-3 py-1 rounded-lg font-semibold transition-all ${
              mainView === "whiteboard" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
            }`}
          >
            Digital Whiteboard
          </button>
          <button
            onClick={() => setMainView("presentation")}
            className={`px-3 py-1 rounded-lg font-semibold transition-all ${
              mainView === "presentation" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
            }`}
          >
            Lecture Notes / PDF
          </button>
          <button
            onClick={() => setMainView("video")}
            className={`px-3 py-1 rounded-lg font-semibold transition-all ${
              mainView === "video" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
            }`}
          >
            Speaker Video View
          </button>
        </div>

        {/* Classroom Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMicOn(!micOn)}
            className={`p-2 rounded-xl border text-xs transition-colors ${
              micOn ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-surface-200 text-zinc-400 border-surface-300"
            }`}
            title={micOn ? "Mute Microphone" : "Unmute Microphone"}
          >
            {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setVideoOn(!videoOn)}
            className={`p-2 rounded-xl border text-xs transition-colors ${
              videoOn ? "bg-brand-500/20 text-brand-300 border-brand-500/40" : "bg-surface-200 text-zinc-400 border-surface-300"
            }`}
            title={videoOn ? "Turn Camera Off" : "Turn Camera On"}
          >
            {videoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
          </button>

          <Link
            href={`/sessions/${id}/summary`}
            className="px-3.5 py-1.5 rounded-xl bg-surface-200 hover:bg-rose-500/20 border border-surface-300 hover:border-rose-500/40 text-xs font-semibold text-zinc-300 hover:text-rose-300 transition-colors"
          >
            End / View Summary
          </Link>
        </div>
      </header>

      {/* Main Classroom Workspace Grid */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Stage Area: Whiteboard / Presentation / Video */}
        <div className="flex-1 flex flex-col bg-surface-50 relative overflow-hidden">
          {/* Main Stage View A: Digital Whiteboard */}
          {mainView === "whiteboard" && (
            <div className="flex-1 flex flex-col relative overflow-hidden">
              {/* Whiteboard Floating Toolbar */}
              <div className="absolute top-3 left-4 z-20 flex items-center gap-2 p-1.5 rounded-2xl bg-surface-100/90 backdrop-blur-md border border-surface-300 shadow-xl">
                <button
                  type="button"
                  onClick={() => setTool("pen")}
                  className={`p-2 rounded-xl text-xs font-semibold transition-all ${
                    tool === "pen" ? "bg-brand-500 text-white" : "text-zinc-400 hover:text-white"
                  }`}
                  title="Pen Draw"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setTool("eraser")}
                  className={`p-2 rounded-xl text-xs font-semibold transition-all ${
                    tool === "eraser" ? "bg-brand-500 text-white" : "text-zinc-400 hover:text-white"
                  }`}
                  title="Eraser"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Color Palette */}
                <div className="flex items-center gap-1 px-2 border-l border-surface-300">
                  {["#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#ffffff"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        setDrawColor(c);
                        setTool("pen");
                      }}
                      className={`w-5 h-5 rounded-full border-2 transition-transform ${
                        drawColor === c ? "scale-125 border-white" : "border-transparent"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>

                {/* Math Formulas Quick Stamp for Lecturer */}
                <div className="hidden sm:flex items-center gap-1 border-l border-surface-300 pl-2">
                  <button
                    onClick={() => stampFormula("X[k] = sum(x[n] * W_N^kn)")}
                    className="px-2 py-1 rounded bg-surface-200 text-[10px] font-mono text-brand-300 hover:bg-surface-300"
                  >
                    + DFT Formula
                  </button>
                  <button
                    onClick={() => stampFormula("W_N = e^(-j*2pi/N)")}
                    className="px-2 py-1 rounded bg-surface-200 text-[10px] font-mono text-brand-300 hover:bg-surface-300"
                  >
                    + Twiddle
                  </button>
                  <button
                    onClick={clearWhiteboard}
                    className="px-2 py-1 rounded bg-rose-500/10 text-[10px] font-semibold text-rose-400 hover:bg-rose-500/20"
                  >
                    Clear Board
                  </button>
                </div>
              </div>

              {/* HTML5 Whiteboard Canvas */}
              <canvas
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className="w-full h-full bg-[#0c0d12] cursor-crosshair"
              />

              {/* Live Picture-in-Picture Teacher Camera View */}
              <div className="absolute bottom-4 left-4 z-20 w-48 sm:w-64 rounded-2xl overflow-hidden border-2 border-brand-500/40 shadow-2xl bg-surface-100 group">
                <img
                  src={session?.teacher?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
                  alt="Teacher Feed"
                  className="w-full h-28 sm:h-36 object-cover"
                />
                <div className="p-2 bg-black/80 backdrop-blur-xs flex items-center justify-between text-[11px] text-white">
                  <span className="font-bold truncate">{session?.teacher?.name} (Host)</span>
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
                    <Mic className="w-3 h-3" /> Speaking
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Main Stage View B: Presentation Notes / PDF */}
          {mainView === "presentation" && (
            <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-surface-50">
              <div className="p-6 rounded-3xl bg-surface-100 border border-surface-300 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-surface-300">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brand-400" />
                    <span>Live Slide Presentation: Unit 1 — Frequency Domain Analysis</span>
                  </h3>
                  <span className="text-xs font-mono text-zinc-400">Slide 3 of 12</span>
                </div>

                <div className="p-5 rounded-2xl bg-surface-200/50 border border-surface-300/60 font-sans text-xs sm:text-sm text-zinc-200 leading-relaxed space-y-3">
                  <h4 className="font-bold text-brand-300 text-sm">Theorem: Circular Convolution via DFT Multiplicative Property</h4>
                  <LatexRenderer
                    content={`Let $x_1[n] \\stackrel{DFT}{\\longleftrightarrow} X_1[k]$ and $x_2[n] \\stackrel{DFT}{\\longleftrightarrow} X_2[k]$.
The circular convolution is defined as:
$$y_c[n] = x_1[n] \\circledast x_2[n] = \\sum_{m=0}^{N-1} x_1[m] x_2[((n-m))_N]$$
In frequency domain:
$$Y_c[k] = X_1[k] \\cdot X_2[k]$$

**Exam Warning:** If linear convolution is required, zero pad signals such that $N \\ge L + M - 1$. Otherwise, time aliasing will distort the first $L+M-1-N$ samples.`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Main Stage View C: Video Gallery */}
          {mainView === "video" && (
            <div className="flex-1 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 overflow-y-auto bg-surface-50">
              {/* Speaker Main Tile */}
              <div className="sm:col-span-2 relative rounded-3xl overflow-hidden border-2 border-brand-500 shadow-2xl bg-surface-100 min-h-[280px]">
                <img
                  src={session?.teacher?.avatar}
                  alt={session?.teacher?.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-black/80 px-3 py-1 rounded-xl text-xs font-bold text-white flex items-center gap-2">
                  <span>{session?.teacher?.name} (Faculty)</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
              </div>

              {/* Student tiles */}
              <div className="relative rounded-3xl overflow-hidden border border-surface-300 bg-surface-100 flex items-center justify-center min-h-[140px]">
                <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover ring-2 ring-brand-500/40" />
                <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[10px] text-white">
                  You (@{user.username})
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side Panel: Doubts, Chat, AI Assistant & Classmates */}
        <aside className="w-80 sm:w-96 border-l border-surface-300 bg-surface-100 flex flex-col shrink-0">
          {/* Panel Header Tabs */}
          <div className="p-2 border-b border-surface-300 grid grid-cols-4 gap-1 text-[11px] font-bold">
            <button
              onClick={() => setSideTab("doubts")}
              className={`py-1.5 rounded-lg transition-all text-center relative ${
                sideTab === "doubts" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              }`}
            >
              <span>Doubts</span>
              {doubts.length > 0 && (
                <span className="ml-1 text-[9px] px-1 py-0.2 rounded-full bg-rose-500 text-white">
                  {doubts.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setSideTab("chat")}
              className={`py-1.5 rounded-lg transition-all text-center ${
                sideTab === "chat" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              }`}
            >
              Chat
            </button>
            <button
              onClick={() => setSideTab("ai_assistant")}
              className={`py-1.5 rounded-lg transition-all text-center ${
                sideTab === "ai_assistant" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              }`}
            >
              AI Assist
            </button>
            <button
              onClick={() => setSideTab("students")}
              className={`py-1.5 rounded-lg transition-all text-center ${
                sideTab === "students" ? "bg-brand-500 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              }`}
            >
              Scholars
            </button>
          </div>

          {/* Panel Content A: Structured Intelligent Doubt Queue */}
          {sideTab === "doubts" && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="p-3 border-b border-surface-300 flex items-center justify-between bg-surface-200/50">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Intelligent Doubt Queue
                </span>
                <button
                  type="button"
                  onClick={() => setShowDoubtForm(!showDoubtForm)}
                  className="px-2.5 py-1 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-[11px] font-bold flex items-center gap-1 transition-colors"
                >
                  <HelpCircle className="w-3 h-3" />
                  <span>Ask Doubt</span>
                </button>
              </div>

              {/* New Doubt Form Popup */}
              {showDoubtForm && (
                <form onSubmit={handleSubmitDoubt} className="p-3.5 bg-surface-200 border-b border-surface-300 space-y-2.5 animate-fade-in">
                  <textarea
                    rows={2}
                    required
                    value={newDoubtText}
                    onChange={(e) => setNewDoubtText(e.target.value)}
                    placeholder="Type your academic doubt for the professor..."
                    className="w-full p-2.5 rounded-xl bg-surface-100 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 resize-none font-sans"
                  />
                  <input
                    type="text"
                    value={newDoubtLatex}
                    onChange={(e) => setNewDoubtLatex(e.target.value)}
                    placeholder="LaTeX equation (optional e.g. W_N^{kn})"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-surface-100 border border-surface-300 text-xs font-mono text-zinc-200 placeholder-zinc-500 focus:outline-none"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowDoubtForm(false)}
                      className="px-2.5 py-1 rounded-lg text-xs text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1 rounded-lg bg-brand-500 text-white text-xs font-bold"
                    >
                      Submit to Queue
                    </button>
                  </div>
                </form>
              )}

              {/* Doubts List */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {doubts.map((d) => (
                  <div
                    key={d.id}
                    className={`p-3.5 rounded-2xl border transition-all space-y-2 ${
                      d.isGroupedRepeated
                        ? "bg-amber-500/10 border-amber-500/30"
                        : "bg-surface-200/50 border-surface-300"
                    }`}
                  >
                    {/* Repeated Doubt Grouping Alert */}
                    {d.isGroupedRepeated && (
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>Grouped Doubt &bull; {d.groupedCount || 45} Students Asked</span>
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <img src={d.studentAvatar} alt={d.studentName} className="w-6 h-6 rounded-full object-cover" />
                        <div>
                          <p className="text-[11px] font-bold text-white">{d.studentName}</p>
                          <span className="text-[9px] text-zinc-400 font-mono">{d.topicTag} &middot; {d.timestamp}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleUpvoteDoubt(d.id)}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-surface-100 hover:bg-surface-300 border border-surface-300 text-[10px] text-zinc-300"
                      >
                        <ThumbsUp className="w-3 h-3 text-amber-400" />
                        <span>{d.upvotes}</span>
                      </button>
                    </div>

                    <p className="text-xs text-zinc-200 leading-snug">{d.questionText}</p>

                    {d.latexFormula && (
                      <div className="p-2 rounded-lg bg-surface-100 border border-surface-300 text-xs font-mono text-brand-300 overflow-x-auto">
                        <LatexRenderer content={`$$${d.latexFormula}$$`} />
                      </div>
                    )}

                    {/* Teacher Live Answer if answered */}
                    {d.teacherAnswer && (
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] space-y-1">
                        <p className="font-bold text-emerald-300 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Faculty Answer:
                        </p>
                        <p className="text-zinc-200 leading-relaxed">{d.teacherAnswer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Panel Content B: Classroom Live Chat */}
          {sideTab === "chat" && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {messages.map((m) => (
                  <div key={m.id} className="space-y-1 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className={`font-bold ${
                        m.senderRole === "teacher"
                          ? "text-brand-400"
                          : m.senderRole === "ai_assistant"
                          ? "text-accent-cyan"
                          : "text-zinc-200"
                      }`}>
                        {m.senderName}
                      </span>
                      <span className="text-[10px] text-zinc-500">{m.timestamp}</span>
                      {m.isPinned && (
                        <span className="text-[9px] bg-amber-500/20 text-amber-400 px-1.5 py-0.2 rounded font-bold">
                          PINNED
                        </span>
                      )}
                    </div>
                    <p className="text-zinc-300 leading-relaxed font-sans">{m.text}</p>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-2.5 border-t border-surface-300 flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Chat with teacher & classmates..."
                  className="flex-1 px-3 py-2 rounded-xl bg-surface-200 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 font-sans"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="p-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white disabled:opacity-50 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}

          {/* Panel Content C: AI Classroom Assistant */}
          {sideTab === "ai_assistant" && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="p-3.5 rounded-2xl bg-brand-500/10 border border-brand-500/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-300">
                  <BrainCircuit className="w-4 h-4 text-brand-400" />
                  <span>Real-Time Lecture Copilot</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  The AI Assistant tracks student queries, groups duplicate doubts, and synthesizes step notes alongside the professor.
                </p>
              </div>

              {/* Live Concept Summary Card */}
              <div className="p-3.5 rounded-2xl bg-surface-200/50 border border-surface-300 space-y-2 text-xs">
                <h4 className="font-bold text-white">Live Topic Notes: Circular Convolution</h4>
                <p className="text-zinc-300 leading-relaxed">
                  Linear convolution produces $L + M - 1$ terms. Multiplication in frequency domain via DFT maps directly to **Circular Convolution** modulo N.
                </p>
                <div className="p-2 rounded-lg bg-surface-100 font-mono text-[11px] text-accent-cyan">
                  Zero Padding: N &gt;= L + M - 1
                </div>
              </div>

              {/* Quick Comprehension Quiz */}
              <div className="p-3.5 rounded-2xl bg-surface-200/50 border border-surface-300 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white">Quick Comprehension Check</h4>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold">2 Questions</span>
                </div>
                <p className="text-zinc-300">
                  What is the value of the twiddle factor $W_4^0$?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => alert("Correct! W_4^0 = e^0 = 1")}
                    className="p-2 rounded-xl bg-surface-100 hover:bg-emerald-500/20 border border-surface-300 text-xs font-mono text-zinc-200"
                  >
                    1 (Correct)
                  </button>
                  <button
                    onClick={() => alert("Incorrect. W_4^0 = 1.")}
                    className="p-2 rounded-xl bg-surface-100 hover:bg-rose-500/20 border border-surface-300 text-xs font-mono text-zinc-200"
                  >
                    -j
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Panel Content D: Classmates & Scholars List (180 capacity) */}
          {sideTab === "students" && (
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              <div className="p-2 text-xs text-zinc-400 font-semibold border-b border-surface-300/60">
                {session?.currentStudentsCount || 94} Classmates in Room (Capacity 180)
              </div>
              {[
                { name: "Rahul Sharma (You)", handle: "@rahul_s", role: "Student" },
                { name: "Priya Nair", handle: "@priya_nair", role: "Candidate Master" },
                { name: "Arjun Verma", handle: "@arjun_v", role: "Student" },
                { name: "Devendra Kulkarni", handle: "@dev_k", role: "Student" },
                { name: "Ananya Iyer", handle: "@ananya_ai", role: "Student" },
              ].map((st, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-surface-200/40 border border-surface-300/50 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-white">{st.name}</p>
                    <p className="text-[10px] text-zinc-400 font-mono">{st.handle}</p>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 bg-surface-100 px-2 py-0.5 rounded">
                    {st.role}
                  </span>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
