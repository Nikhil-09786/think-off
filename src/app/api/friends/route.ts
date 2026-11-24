import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  return NextResponse.json({
    success: true,
    friends: db.users.filter(u => u.id !== db.currentUser.id),
    activities: db.activities
  });
}

export async function POST(request: NextRequest) {
  try {
    const { targetUserId, questionId, challengeMessage } = await request.json();
    const target = db.users.find(u => u.id === targetUserId);
    if (!target) {
      return NextResponse.json({ success: false, error: "Target user not found" }, { status: 404 });
    }

    db.notifications.unshift({
      id: `notif_${Date.now()}`,
      userId: target.id,
      title: `Academic Challenge from @${db.currentUser.username}`,
      message: challengeMessage || `Challenged you to solve problem on Think-Off.`,
      type: "challenge_received",
      link: questionId ? `/questions/${questionId}` : "/explore",
      isRead: false,
      createdAt: "Just now"
    });

    return NextResponse.json({ success: true, message: `Challenge sent to @${target.username}!` });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
