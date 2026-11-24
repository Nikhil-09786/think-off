import { NextRequest, NextResponse } from "next/server";
import { getQuestions, createQuestion } from "@/lib/db";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const feed = searchParams.get("feed") || undefined;
  const exam = searchParams.get("exam") || undefined;
  const subject = searchParams.get("subject") || undefined;
  const difficulty = searchParams.get("difficulty") || undefined;
  const query = searchParams.get("query") || undefined;

  const questions = getQuestions({ feed, exam, subject, difficulty, query });
  return NextResponse.json({ success: true, questions });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const question = createQuestion(body);
    return NextResponse.json({ success: true, question });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
