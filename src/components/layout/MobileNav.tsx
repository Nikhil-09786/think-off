"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Compass, Bot, Award, User, Video } from "lucide-react";

export default function MobileNav() {
  const pathname = usePathname();

  const items = [
    { label: "Feed", href: "/", icon: Flame },
    { label: "Sessions", href: "/sessions", icon: Video, highlight: true },
    { label: "Explore", href: "/explore", icon: Compass },
    { label: "Contests", href: "/contests", icon: Award },
    { label: "Profile", href: "/profile", icon: User },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-50/95 backdrop-blur-lg border-t border-surface-300 py-2 px-3 flex items-center justify-around">
      {items.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-[10px] font-medium transition-all ${
              isActive
                ? "text-brand-400 font-bold"
                : item.highlight
                ? "text-accent-violet"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? "text-brand-400" : ""}`} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
