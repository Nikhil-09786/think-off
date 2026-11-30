import { NextRequest, NextResponse } from "next/server";
import { getPostClassSummary } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const summary = getPostClassSummary(params.id);
  if (!summary) {
    return NextResponse.json({ success: false, error: "Post-class summary not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, summary });
}
