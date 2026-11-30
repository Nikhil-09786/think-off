import { NextRequest, NextResponse } from "next/server";
import { getSessionById } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = getSessionById(params.id);
  if (!session) {
    return NextResponse.json({ success: false, error: "Session not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, session });
}
