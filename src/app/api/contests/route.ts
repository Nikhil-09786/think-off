import { NextRequest, NextResponse } from "next/server";
import { getContests, db } from "@/lib/db";

export async function GET() {
  const contests = getContests();
  return NextResponse.json({ success: true, contests });
}

export async function POST(request: NextRequest) {
  try {
    const { contestId } = await request.json();
    const contest = db.contests.find(c => c.id === contestId);
    if (!contest) {
      return NextResponse.json({ success: false, error: "Contest not found" }, { status: 404 });
    }
    contest.participantsCount += 1;
    return NextResponse.json({ success: true, contest });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
