import { NextRequest, NextResponse } from "next/server";
import { getSubmissionById } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const submission = getSubmissionById(params.id);
  if (!submission) {
    return NextResponse.json({ success: false, error: "Submission not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, submission });
}
