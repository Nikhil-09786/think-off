import { NextRequest, NextResponse } from "next/server";
import { toggleSaveQuestion, db } from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const isSaved = toggleSaveQuestion(db.currentUser.id, params.id);
  return NextResponse.json({ success: true, isSaved });
}
