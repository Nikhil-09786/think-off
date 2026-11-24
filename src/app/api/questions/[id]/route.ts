import { NextRequest, NextResponse } from "next/server";
import { getQuestionById, db } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const question = getQuestionById(params.id);
  if (!question) {
    return NextResponse.json({ success: false, error: "Question not found" }, { status: 404 });
  }

  const isSaved = !!(db.savedQuestionIds[db.currentUser.id] && db.savedQuestionIds[db.currentUser.id].includes(params.id));

  return NextResponse.json({ success: true, question, isSaved });
}
