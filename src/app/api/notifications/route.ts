import { NextRequest, NextResponse } from "next/server";
import { getNotifications, markNotificationRead, db } from "@/lib/db";

export async function GET() {
  const notifications = getNotifications(db.currentUser.id);
  return NextResponse.json({ success: true, notifications });
}

export async function POST(request: NextRequest) {
  try {
    const { notificationId } = await request.json();
    if (notificationId) {
      markNotificationRead(notificationId);
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
