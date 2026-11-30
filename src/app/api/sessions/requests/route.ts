import { NextRequest, NextResponse } from "next/server";
import { getLearningRequests, createLearningRequest } from "@/lib/db";

export async function GET() {
  const requests = getLearningRequests();
  return NextResponse.json({ success: true, requests });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newReq = createLearningRequest(body);
    return NextResponse.json({ success: true, request: newReq });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
