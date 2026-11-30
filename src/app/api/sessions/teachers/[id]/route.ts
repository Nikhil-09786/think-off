import { NextRequest, NextResponse } from "next/server";
import { getTeacherById } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const teacher = getTeacherById(params.id);
  if (!teacher) {
    return NextResponse.json({ success: false, error: "Teacher not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, teacher });
}
