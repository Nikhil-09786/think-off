import { NextRequest, NextResponse } from "next/server";
import { getSessions, createSession } from "@/lib/db";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const subject = searchParams.get("subject") || undefined;
  const type = searchParams.get("type") || undefined;
  const status = searchParams.get("status") || undefined;

  const sessions = getSessions({ subject, type, status });
  return NextResponse.json({ success: true, sessions });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const session = createSession(body);
    return NextResponse.json({ success: true, session });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
