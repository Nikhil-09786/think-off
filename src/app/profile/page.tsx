"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { Submission } from "@/types";
import UserProfileView from "@/components/profile/UserProfileView";

export default function MyProfilePage() {
  const { user, setShowOnboarding } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  useEffect(() => {
    fetch(`/api/submissions?userId=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.submissions) {
          setSubmissions(data.submissions);
        }
      })
      .catch(() => {});
  }, [user.id]);

  return (
    <UserProfileView
      user={user}
      submissions={submissions}
      isOwner={true}
      onEditProfile={() => setShowOnboarding(true)}
    />
  );
}
