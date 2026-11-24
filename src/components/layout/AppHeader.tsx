"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { AppNotification } from "@/types";
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  PlusCircle, 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  ArrowUpRight, 
  UserCheck, 
  Menu,
  X
} from "lucide-react";

export default function AppHeader() {
  const { user, theme, toggleTheme, setShowOnboarding, switchUser, availableUsers } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAccountSwitch, setShowAccountSwitch] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetch("/api/notifications")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.notifications) {
          setNotifications(data.notifications);
        }
      })
      .catch(() => {});
  }, []);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    fetch("/api/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    }).catch(() => {});
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-20 w-full bg-surface-50/90 backdrop-blur-md border-b border-surface-300 px-4 lg:px-8 py-3 flex items-center justify-between">
      {/* Left: Mobile hamburger & Search input */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-surface-200"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search problems, topics, theorems, students..."
            className="w-full pl-9 pr-12 py-2 rounded-xl bg-surface-100 border border-surface-300 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all font-sans"
          />
          <kbd className="hidden sm:inline-block absolute right-2.5 top-2 px-1.5 py-0.5 text-[10px] font-mono text-zinc-500 bg-surface-200 border border-surface-300 rounded">
            ↵
          </kbd>
        </form>
      </div>

      {/* Right: Quick actions & Profile status */}
      <div className="flex items-center gap-2.5">
        {/* Create Question Button */}
        <Link
          href="/admin?action=new_question"
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-200 hover:bg-surface-300 border border-surface-300 text-xs font-medium text-zinc-200 transition-all"
        >
          <PlusCircle className="w-4 h-4 text-brand-400" />
          <span>Post Question</span>
        </Link>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          title={`Switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
          className="p-2 rounded-xl bg-surface-100 border border-surface-300 text-zinc-400 hover:text-white hover:bg-surface-200 transition-colors"
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-surface-100 border border-surface-300 text-zinc-400 hover:text-white hover:bg-surface-200 transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-surface-100 border border-surface-300 shadow-2xl p-4 z-40 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-surface-300 mb-3">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Notifications</h4>
                  {unreadCount > 0 && (
                    <span className="text-[10px] bg-brand-500/20 text-brand-400 px-2 py-0.5 rounded-full font-mono">
                      {unreadCount} unread
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-[11px] text-zinc-400 hover:text-brand-400"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="text-xs text-zinc-500 text-center py-4">No notifications yet.</p>
                ) : (
                  notifications.map((n) => (
                    <Link
                      key={n.id}
                      href={n.link}
                      onClick={() => setShowNotifications(false)}
                      className={`block p-3 rounded-xl border text-xs transition-colors ${
                        !n.isRead
                          ? "bg-brand-500/10 border-brand-500/30 text-zinc-200"
                          : "bg-surface-200/50 border-surface-300/50 text-zinc-400 hover:bg-surface-200"
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-white mb-1">
                        <span className="truncate">{n.title}</span>
                        <span className="text-[10px] text-zinc-500 font-normal shrink-0">{n.createdAt}</span>
                      </div>
                      <p className="text-[11px] line-clamp-2 leading-relaxed text-zinc-300">{n.message}</p>
                    </Link>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Account Switcher & Profile Button */}
        <div className="relative">
          <button
            onClick={() => setShowAccountSwitch(!showAccountSwitch)}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-surface-100 hover:bg-surface-200 border border-surface-300 text-xs font-medium text-white transition-all"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-6 h-6 rounded-lg object-cover ring-1 ring-brand-500/40"
            />
            <span className="hidden sm:inline font-mono font-semibold text-accent-cyan">
              {user.overallRating}
            </span>
          </button>

          {showAccountSwitch && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-surface-100 border border-surface-300 shadow-2xl p-3 z-40 animate-fade-in space-y-2">
              <div className="p-2 border-b border-surface-300">
                <p className="text-xs font-bold text-white">{user.name}</p>
                <p className="text-[11px] font-mono text-brand-400">@{user.username} &middot; {user.examCategory}</p>
              </div>

              <div className="space-y-1">
                <button
                  onClick={() => {
                    setShowAccountSwitch(false);
                    setShowOnboarding(true);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-zinc-300 hover:bg-surface-200 hover:text-white flex items-center justify-between"
                >
                  <span>Edit Academic Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </button>

                <Link
                  href="/profile"
                  onClick={() => setShowAccountSwitch(false)}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-zinc-300 hover:bg-surface-200 hover:text-white flex items-center justify-between"
                >
                  <span>View Public Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </Link>
              </div>

              {/* Fast User Switcher for demonstration & multi-exam testing */}
              <div className="pt-2 border-t border-surface-300">
                <p className="text-[10px] uppercase font-bold text-zinc-400 px-2 mb-1.5 tracking-wider">
                  Switch Persona Demo
                </p>
                {availableUsers.map((u) => {
                  const isCurrent = u.username === user.username;
                  return (
                    <button
                      key={u.id}
                      onClick={() => {
                        switchUser(u.username);
                        setShowAccountSwitch(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                        isCurrent
                          ? "bg-brand-500/20 text-brand-300 font-semibold"
                          : "text-zinc-400 hover:bg-surface-200 hover:text-white"
                      }`}
                    >
                      <img src={u.avatar} alt={u.name} className="w-5 h-5 rounded-full object-cover" />
                      <div className="text-left flex-1 truncate">
                        <span className="block truncate">{u.name}</span>
                        <span className="text-[10px] text-zinc-400 block">{u.examCategory} &middot; {u.overallRating} Elo</span>
                      </div>
                      {isCurrent && <CheckCircle2 className="w-3.5 h-3.5 text-brand-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
