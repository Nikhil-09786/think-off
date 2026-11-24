import { NextRequest, NextResponse } from "next/server";
import { getLeaderboards } from "@/lib/db";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const subject = searchParams.get("subject") || undefined;
  const timeframe = searchParams.get("timeframe") || undefined;

  const leaderboards = getLeaderboards({ subject, timeframe });
  return NextResponse.json({ success: true, leaderboards });
}
