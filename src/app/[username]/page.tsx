"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { User, Submission } from "@/types";
import UserProfileView from "@/components/profile/UserProfileView";
import { useAuth } from "@/lib/auth-context";

export default function PublicUserProfilePage() {
  const params = useParams();
  const rawUsername = params.username as string;
  const username = decodeURIComponent(rawUsername).replace(/^@/, "");
  const { user: currentUser } = useAuth();

  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/friends")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.friends) {
          const all = [currentUser, ...data.friends];
          const found = all.find((u) => u.username.toLowerCase() === username.toLowerCase());
          if (found) {
            setProfileUser(found);
          }
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [username, currentUser]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center">
        <p className="text-xs text-zinc-500 animate-pulse">Loading scholar profile...</p>
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="max-w-5xl mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="text-lg font-bold text-white">Scholar @{username} not found</h2>
        <p className="text-xs text-zinc-400">Verify the handle spelling or explore the national leaderboards.</p>
      </div>
    );
  }

  const isOwner = currentUser.id === profileUser.id;

  return (
    <UserProfileView
      user={profileUser}
      submissions={submissions}
      isOwner={isOwner}
    />
  );
}
