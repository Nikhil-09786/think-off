import { NextRequest, NextResponse } from "next/server";
import { getSubmissions } from "@/lib/db";
import { handleSubmission } from "@/lib/ai-evaluation";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const questionId = searchParams.get("questionId") || undefined;
  const userId = searchParams.get("userId") || undefined;

  const submissions = getSubmissions({ questionId, userId });
  return NextResponse.json({ success: true, submissions });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { questionId, solutionType, typedContent, handwrittenPages, timeTakenSeconds } = body;

    if (!questionId) {
      return NextResponse.json({ success: false, error: "questionId is required" }, { status: 400 });
    }

    const submission = await handleSubmission({
      questionId,
      solutionType: solutionType || "typed",
      typedContent,
      handwrittenPages,
      timeTakenSeconds: timeTakenSeconds || 180
    });

    return NextResponse.json({ success: true, submission });
  } catch (error: any) {
    console.error("Submission evaluation error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
